"""Offline browser regression tests for the actual checked-out staff portal."""
import mimetypes
import os
from pathlib import Path
import unittest
from urllib.parse import parse_qs, unquote, urlsplit

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://swiftenglish.github.io"
URL = ORIGIN + "/staff/"
REPORTS = ORIGIN + "/reports-v3/"


class PortalTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pw = sync_playwright().start()
        options = {}
        if os.environ.get("CHROMIUM_PATH"):
            options["executable_path"] = os.environ["CHROMIUM_PATH"]
        cls.browser = cls.pw.chromium.launch(**options)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()

    def setUp(self):
        self.contexts = []
        self.errors = []

    def tearDown(self):
        for context in self.contexts:
            context.close()
        self.assertEqual(self.errors, [], "Unhandled page errors")

    def page(self, width=390, height=844, *, theme="light", js=True,
             report_status=200, report_date="2027-01-08", reduced="no-preference"):
        compact = width < 768
        context = self.browser.new_context(
            viewport={"width": width, "height": height},
            is_mobile=compact, has_touch=compact, color_scheme=theme,
            java_script_enabled=js, reduced_motion=reduced,
        )
        self.contexts.append(context)

        def serve(route):
            url = urlsplit(route.request.url)
            if url.scheme == "https" and url.netloc == "swiftenglish.github.io":
                if url.path == "/reports-v3/":
                    # Synthetic public report source; no authenticated API or live data.
                    route.fulfill(status=report_status, content_type="text/html",
                                  body=f'<input id="date" type="date" value="{report_date}">')
                    return
                if url.path.startswith("/staff/"):
                    path = (ROOT / (unquote(url.path[7:]) or "index.html")).resolve()
                    if path.is_relative_to(ROOT) and path.is_file():
                        mime = mimetypes.guess_type(str(path))[0]
                        route.fulfill(path=str(path), content_type=mime or "application/octet-stream")
                        return
            if url.scheme == "https" and url.netloc == "www.google.com" and url.path == "/search":
                route.fulfill(status=200, content_type="text/html", body="<h1>Search fixture</h1>")
                return
            route.abort()

        context.route("**/*", serve)
        context.on("page", lambda page: page.on("pageerror", lambda error: self.errors.append(str(error))))
        page = context.new_page()
        response = page.goto(URL, wait_until="load")
        self.assertIsNotNone(response)
        self.assertEqual(response.status, 200)
        return page

    def test_mobile_layout_and_links(self):
        for width in (320, 390):
            with self.subTest(width=width):
                page = self.page(width)
                main = page.locator("main")
                expect(main.get_by_role("link", name="Timetable", exact=True)).to_have_attribute("href", ORIGIN + "/timetable/")
                expect(main.get_by_role("link", name="Swift Books", exact=True)).to_have_attribute("href", ORIGIN + "/resources/")
                expect(main.get_by_role("link", name="Progress reports", exact=True)).to_have_attribute("href", REPORTS)
                expect(main.locator(".classroom-tool")).to_be_hidden()
                expect(page.get_by_role("navigation", name="Portal shortcuts")).to_be_visible()
                expect(page.locator("#reportDate")).to_have_text("Default date: 8 January 2027")
                self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), width)
                page.locator("footer").scroll_into_view_if_needed()
                # At the end of the document the fixed bar must not cover the footer.
                page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
                footer_bottom = page.locator("footer").bounding_box()["y"]
                nav_top = page.locator(".mobile-nav").bounding_box()["y"]
                self.assertLess(footer_bottom, nav_top)
                for target in page.locator(".mobile-nav a").all():
                    self.assertGreaterEqual(target.bounding_box()["height"], 48)

    def test_desktop_and_tablet_layout(self):
        for width in (768, 1280):
            with self.subTest(width=width):
                page = self.page(width)
                expect(page.locator(".classroom-tool")).to_be_visible()
                expect(page.locator(".classroom-tool")).to_have_attribute("href", ORIGIN + "/classroom/")
                expect(page.locator(".mobile-nav")).to_be_hidden()
                self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), width)

    def test_theme_selection_and_persistence(self):
        page = self.page(theme="dark")
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        theme = page.get_by_label("Theme", exact=True)
        expect(theme).to_be_visible()
        theme.select_option("light")
        expect(page.locator("html")).to_have_attribute("data-theme", "light")
        page.reload()
        expect(page.locator("html")).to_have_attribute("data-theme", "light")
        theme.select_option("system")
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")

    def test_navigation_and_history(self):
        page = self.page()
        nav = page.get_by_role("navigation", name="Portal shortcuts")
        expect(nav.get_by_role("link", name="Home", exact=True)).to_have_attribute("aria-current", "location")
        nav.get_by_role("link", name="Apps", exact=True).click()
        expect(page).to_have_url(URL + "#applications")
        expect(nav.get_by_role("link", name="Apps", exact=True)).to_have_attribute("aria-current", "location")
        nav.get_by_role("link", name="Search", exact=True).click()
        expect(page).to_have_url(URL + "#web-search")
        expect(nav.get_by_role("link", name="Search", exact=True)).to_have_attribute("aria-current", "location")
        page.go_back()
        expect(nav.get_by_role("link", name="Apps", exact=True)).to_have_attribute("aria-current", "location")

    def test_report_fallback_on_error_or_invalid_date(self):
        for status, value in ((503, "2027-01-08"), (200, "2027-02-31")):
            with self.subTest(status=status, value=value):
                page = self.page(report_status=status, report_date=value)
                expect(page.locator("#reportDate")).to_have_text("Check the default date in Reports.")
                expect(page.locator("#reportsLink")).to_have_attribute("href", REPORTS)

    def test_search_rejects_empty_and_trims_query(self):
        page = self.page()
        field = page.locator("#googleQuery")
        field.fill("   ")
        page.locator(".search-submit").click()
        self.assertFalse(field.evaluate("(el) => el.validity.valid"))
        field.fill("  present perfect  ")
        with page.expect_popup() as popup_info:
            page.locator(".search-submit").click()
        popup = popup_info.value
        popup.wait_for_load_state()
        self.assertEqual(parse_qs(urlsplit(popup.url).query).get("q"), ["present perfect"])

    def test_keyboard_focus_and_reduced_motion(self):
        page = self.page(1280, reduced="reduce")
        page.keyboard.press("Tab")
        self.assertTrue(page.evaluate("document.activeElement.matches(':focus-visible')"))
        expect(page.locator(".workspace-art")).to_have_css("animation-name", "none")
        expect(page.locator(".tile-icon").first).to_have_css("transition-duration", "0s")

    def test_no_javascript_native_fallbacks(self):
        page = self.page(js=False)
        expect(page.locator("#reportDate")).to_have_text("Check the default date in Reports.")
        expect(page.locator("#reportsLink")).to_have_attribute("href", REPORTS)
        expect(page.locator("#googleQuery")).to_be_visible()
        expect(page.locator(".mobile-nav")).to_be_visible()


if __name__ == "__main__":
    unittest.main(verbosity=2)
