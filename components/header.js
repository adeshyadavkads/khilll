(function () {
  "use strict";

  document.write(
    `
  <!-- Navigation -->
  <nav id="nav">
    <div class="w">
      <a class="logo" href="index.html" aria-label="Kamat Hotels (India) Ltd.">
        <img src="assets/images/logo-dark.png" alt="Kamat Hotels Logo" class="logo-light">
        <img src="assets/images/logo-white.png" alt="Kamat Hotels Logo" class="logo-dark">
      </a>

      <div class="links" role="navigation" aria-label="Primary navigation">
        <a href="index.html">Home</a>

        <div class="nav-item has-dd">
          <a href="#" class="nav-trigger" aria-expanded="false" aria-haspopup="true">
            <span>Who We Are</span>
            <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </a>
          <div class="nav-dd" role="menu">
            <a href="about.html" role="menuitem">About Us</a>
            <a href="milestone.html" role="menuitem">Milestones</a>
            <a href="board-of-directors.html" role="menuitem">Board of Directors</a>
            <a href="committees-of-board.html" role="menuitem">Committees of Board</a>
            <a href="directorships-of-the-board-of-directors.html" role="menuitem">Directorships of the Board</a>
          </div>
        </div>

        <a href="brands.html">Our Brands</a>

        <div class="nav-item has-dd is-mega">
          <a href="investors.html" class="nav-trigger" aria-expanded="false" aria-haspopup="true">
            <span>Investors</span>
            <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </a>
          <div class="nav-mega" role="menu">
            <div class="mega-grid">
              <!-- Column 1: Financials & Disclosures -->
              <div class="mega-col">
                <div>
                  <div class="mega-title">FINANCIALS</div>
                  <ul class="mega-list">
                    <li><a href="annual-reports.html">Annual Reports</a></li>
                    <li><a href="quarterly-results.html">Quarterly Reports</a></li>
                    <li><a href="khil-subsidiary.html">Khil Subsidiary</a></li>
                    <li><a href="investor-presentations.html">Investor Presentations</a></li>
                  </ul>
                </div>

                <div>
                  <div class="mega-title">DISCLOSURES</div>

                  <details class="mega-sub" onmouseenter="this.open=true" onmouseleave="this.open=false">
                    <summary>
                      <span>BOARD MEETING</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </summary>
                    <ul>
                      <li><a href="board-meeting.html">Board Meeting Intimation</a></li>
                      <li><a href="board-meeting-outcome.html">Board Meeting Outcome</a></li>
                    </ul>
                  </details>

                  <details class="mega-sub" onmouseenter="this.open=true" onmouseleave="this.open=false">
                    <summary>
                      <span>ANNUAL GENERAL MEETING</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </summary>
                    <ul>
                      <li><a href="annual-general-meeting.html">Annual General Meeting</a></li>
                      <li><a href="extra-ordinary-general-meeting.html">Extra-Ordinary General Meeting</a></li>
                      <li><a href="postal-ballot.html">Postal Ballot</a></li>
                    </ul>
                  </details>

                  <details class="mega-sub" onmouseenter="this.open=true" onmouseleave="this.open=false">
                    <summary>
                      <span>INSIDER TRADING</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </summary>
                    <ul>
                      <li><a href="trading-window-closure.html">Trading Window Closure</a></li>
                      <li><a href="structural-digital-database.html">Structural Digital Database</a></li>
                    </ul>
                  </details>

                  <ul class="mega-list" style="margin-top:8px">
                    <li><a href="investor-analyst-meet.html">Investor/Analyst Meet</a></li>
                    <li><a href="unclaimed-dividend.html">Unclaimed Dividend</a></li>
                    <li><a href="investor-grievance.html">Investor Grievance</a></li>
                    <li><a href="reconciliation-share-capital-audit.html">Reconciliation Share Capital Audit</a></li>
                    <li><a href="related-party-transactions.html">Related Party Transactions</a></li>
                  </ul>
                </div>
              </div>

              <!-- Column 2: Continuous Disclosures -->
              <div class="mega-col">
                <div>
                  <div class="mega-title" style="visibility:hidden">MORE DISCLOSURES</div>
                  <ul class="mega-list">
                    <li><a href="annual-secretarial-compliance-report.html">Annual Secretarial Compliance Report</a></li>
                    <li><a href="newspaper-publications.html">Newspaper Publications</a></li>
                    <li><a href="book-closure-intimation.html">Book Closure Intimation</a></li>
                    <li><a href="credit-ratings.html">Credit Ratings</a></li>
                    <li><a href="complaince-certificate.html">Compliance Certificate under Reg 40(9)</a></li>
                    <li><a href="appointment-letters-of-directors.html">Appointment Letters of Directors</a></li>
                    <li><a href="sast-regulations.html">SAST Regulations</a></li>
                    <li><a href="confirmation-certificate.html">Confirmation Certificate Reg 74(5)</a></li>
                    <li><a href="complaince-certificate-2.html">Compliance Certificate Reg 7(3)</a></li>
                    <li><a href="regulation-30.html">Regulation 30 of SEBI (LODR) 2015</a></li>
                    <li><a href="others.html">Others</a></li>
                    <li><a href="merger.html">Merger</a></li>
                    <li><a href="Employee Stock Option Scheme 2026.pdf" target="_blank" rel="noopener noreferrer">ESOP Scheme 2026</a></li>
                  </ul>
                </div>
              </div>

              <!-- Column 3: Corporate Governance & Shareholding Pattern -->
              <div class="mega-col">
                <div>
                  <div class="mega-title">CORPORATE GOVERNANCE</div>
                  <ul class="mega-list">
                    <li><a href="related-party-policy.html">Related Party Policy</a></li>
                    <li><a href="insider-trading.html">Insider Trading</a></li>
                    <li><a href="other-policies.html">Other Policies</a></li>
                    <li><a href="corporate-governance-reports.html">Corporate Governance Reports</a></li>
                  </ul>
                </div>

                <div>
                  <div class="mega-title" style="margin-bottom:0">
                    <a href="shareholding-pattern.html">SHAREHOLDING PATTERN</a>
                  </div>
                </div>
              </div>

              <!-- Column 4: Disclosures under Regulation 62 & Investor Info -->
              <div class="mega-col">
                <div>
                  <div class="mega-title">DISCLOSURES UNDER REGULATION 62 OF THE LODR</div>
                  <ul class="mega-list">
                    <li><a href="financial-results-security-cover-certificate.html">Financial Results and Security Cover Certificate</a></li>
                    <li><a href="record-date-intimation.html">Record Date Intimation</a></li>
                    <li><a href="investor-grievance-debt.html">Investor Grievance Debt</a></li>
                    <li><a href="interest-payment-and-redemption.html">Interest Payment and Redemption</a></li>
                    <li><a href="statement-of-deviation-and-variation.html">Statement of Deviation and Variation</a></li>
                    <li><a href="other-disclosures-debt.html">Other Disclosures Debt</a></li>
                  </ul>
                </div>

                <div>
                  <div class="mega-title">INVESTOR INFORMATION</div>
                  <ul class="mega-list">
                    <li><a href="investor-contact.html">Investor Contact Details</a></li>
                    <li><a href="investor-notices.html">Investor Notices</a></li>
                  </ul>
                </div>
              </div>

              <!-- Column 5: Unclaimed Shares & Regulation 46 -->
              <div class="mega-col">
                <div>
                  <div class="mega-title">
                    <a href="unclaimed-shares-dividend.html">UNCLAIMED SHARES AND DIVIDEND</a>
                  </div>
                  <div class="mega-title" style="margin-top:16px;margin-bottom:0">
                    <a href="disclosures-under-Regulation-46-of-the-LODR.html">DISCLOSURES UNDER REGULATION 46 OF THE LODR</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <a href="csr.html">CSR</a>
        <a href="media.html">Media</a>
        <a href="contact.html">Contact</a>
        <a href="careers.html">Careers</a>
      </div>

      <div class="right">
        <a class="btn nav-login-btn" href="employee-login.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
            stroke-linejoin="round" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>Employer Login</span>
        </a>
        <a class="btn l nav-book-btn" href="https://bookings.orchidhotel.com/?chainId=3685" target="_blank"
          rel="noopener noreferrer">Book Now</a>
        <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle navigation">☰</button>
      </div>
    </div>
  </nav>

  <!-- Mobile Drawer -->
  <div class="mobile-drawer" id="mobileDrawer">
    <a href="index.html">Home</a>

    <details class="mobile-acc">
      <summary>
        <span>Who We Are</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
          stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </summary>
      <div class="mobile-sub">
        <a href="about.html">About</a>
        <a href="milestone.html">Milestones</a>
        <a href="board-of-directors.html">Board of Directors</a>
        <a href="committees-of-board.html">Committees of Board</a>
        <a href="directorships-of-the-board-of-directors.html">Directorships of the Board of Directors</a>
      </div>
    </details>

    <a href="brands.html">Our Brands</a>

    <details class="mobile-acc">
      <summary>
        <span>Investors</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
          stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </summary>
      <div class="mobile-sub">
        <a href="investors.html" style="color:var(--ink);font-weight:600">Investors Overview ↗</a>

        <div class="mobile-sub-group">
          <div class="mobile-sub-title">Financials</div>
          <a href="annual-reports.html">Annual Reports</a>
          <a href="quarterly-results.html">Quarterly Reports</a>
          <a href="khil-subsidiary.html">Khil Subsidiary</a>
          <a href="investor-presentations.html">Investor Presentations</a>
        </div>

        <div class="mobile-sub-group">
          <div class="mobile-sub-title">Disclosures — Board &amp; General Meetings</div>
          <a href="board-meeting.html">Board Meeting Intimation</a>
          <a href="board-meeting-outcome.html">Board Meeting Outcome</a>
          <a href="annual-general-meeting.html">Annual General Meeting</a>
          <a href="extra-ordinary-general-meeting.html">Extra-Ordinary General Meeting</a>
          <a href="postal-ballot.html">Postal Ballot</a>
        </div>

        <div class="mobile-sub-group">
          <div class="mobile-sub-title">Insider Trading &amp; Regulatory</div>
          <a href="trading-window-closure.html">Trading Window Closure</a>
          <a href="structural-digital-database.html">Structural Digital Database</a>
          <a href="investor-analyst-meet.html">Investor/Analyst Meet</a>
          <a href="unclaimed-dividend.html">Unclaimed Dividend</a>
          <a href="investor-grievance.html">Investor Grievance</a>
          <a href="reconciliation-share-capital-audit.html">Reconciliation of Share Capital Audit</a>
          <a href="related-party-transactions.html">Related Party Transactions</a>
          <a href="annual-secretarial-compliance-report.html">Annual Secretarial Compliance Report</a>
          <a href="newspaper-publications.html">Newspaper Publications</a>
          <a href="book-closure-intimation.html">Book Closure Intimation</a>
          <a href="credit-ratings.html">Credit Ratings</a>
          <a href="complaince-certificate.html">Compliance Certificate under Reg 40(9)</a>
          <a href="appointment-letters-of-directors.html">Appointment Letters of Directors</a>
          <a href="sast-regulations.html">SAST Regulations</a>
          <a href="confirmation-certificate.html">Confirmation Certificate Reg 74(5)</a>
          <a href="complaince-certificate-2.html">Compliance Certificate Reg 7(3)</a>
          <a href="regulation-30.html">Regulation 30 of SEBI (LODR) 2015</a>
          <a href="others.html">Others</a>
          <a href="merger.html">Merger</a>
          <a href="Employee Stock Option Scheme 2026.pdf" target="_blank" rel="noopener noreferrer">ESOP Scheme 2026</a>
        </div>

        <div class="mobile-sub-group">
          <div class="mobile-sub-title">Corporate Governance &amp; Shareholding</div>
          <a href="related-party-policy.html">Related Party Policy</a>
          <a href="insider-trading.html">Insider Trading</a>
          <a href="other-policies.html">Other Policies</a>
          <a href="corporate-governance-reports.html">Corporate Governance Reports</a>
          <a href="shareholding-pattern.html">Shareholding Pattern</a>
        </div>

        <div class="mobile-sub-group">
          <div class="mobile-sub-title">Disclosures under Reg 62 &amp; Reg 46</div>
          <a href="financial-results-security-cover-certificate.html">Financial Results and Security Cover Certificate</a>
          <a href="record-date-intimation.html">Record Date Intimation</a>
          <a href="investor-grievance-debt.html">Investor Grievance Debt</a>
          <a href="interest-payment-and-redemption.html">Interest Payment and Redemption</a>
          <a href="statement-of-deviation-and-variation.html">Statement of Deviation and Variation</a>
          <a href="other-disclosures-debt.html">Other Disclosures Debt</a>
          <a href="investor-contact.html">Investor Contact Details</a>
          <a href="investor-notices.html">Investor Notices</a>
          <a href="unclaimed-shares-dividend.html">Unclaimed Shares and Dividend</a>
          <a href="disclosures-under-Regulation-46-of-the-LODR.html">Disclosures under Regulation 46 of the LODR</a>
        </div>
      </div>
    </details>

    <a href="csr.html">CSR</a>
    <a href="media.html">Media</a>
    <a href="contact.html">Contact</a>
    <a href="careers.html">Careers</a>
    <a href="employee-login.html">Employer Login</a>
    <a href="https://bookings.orchidhotel.com/?chainId=3685" target="_blank" rel="noopener noreferrer"
      style="color:var(--gold)">Reserve a Room ↗</a>
  </div>
`
  );

  function initHeaderNav() {
    var nav = document.getElementById("nav");
    if (nav) {
      var onScroll = function () {
        nav.classList.toggle("s", window.scrollY > 15);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    var navDropdowns = document.querySelectorAll("#nav .links .nav-item.has-dd");
    var activeNavItem = null;
    var navCloseTimer = null;
    var lastNavPoint = null;
    var hasEnteredNavPanel = false;

    function clearNavCloseTimer() {
      if (navCloseTimer) {
        clearTimeout(navCloseTimer);
        navCloseTimer = null;
      }
    }

    function closeNavDropdowns(except) {
      navDropdowns.forEach(function (item) {
        if (item !== except) {
          item.classList.remove("open");
          var trig = item.querySelector(".nav-trigger");
          if (trig) trig.setAttribute("aria-expanded", "false");
        }
      });
      if (!except) {
        clearNavCloseTimer();
        activeNavItem = null;
        lastNavPoint = null;
        hasEnteredNavPanel = false;
      }
    }

    function openNavDropdown(item, x, y) {
      clearNavCloseTimer();
      if (activeNavItem !== item) {
        hasEnteredNavPanel = false;
        if (typeof x === "number" && typeof y === "number") {
          lastNavPoint = { x: x, y: y };
        }
      }
      closeNavDropdowns(item);
      activeNavItem = item;
      item.classList.add("open");
      var trig = item.querySelector(".nav-trigger");
      if (trig) trig.setAttribute("aria-expanded", "true");
    }

    function isInNavAimZone(x, y, item) {
      var panel = item.querySelector(".nav-dd, .nav-mega");
      if (!panel) return false;
      var pRect = panel.getBoundingClientRect();
      var iRect = item.getBoundingClientRect();
      if (pRect.width === 0 || pRect.height === 0) return false;

      if (x >= pRect.left && x <= pRect.right && y >= pRect.top - 18 && y <= pRect.bottom) {
        return true;
      }
      if (x >= iRect.left - 10 && x <= iRect.right + 10 && y >= iRect.top && y <= pRect.top + 10) {
        return true;
      }
      if (hasEnteredNavPanel) return false;

      var anchor = lastNavPoint || {
        x: iRect.left + iRect.width / 2,
        y: iRect.top + iRect.height / 2,
      };
      if (y < anchor.y - 4 || y > pRect.bottom) return false;

      var leftCornerX = pRect.left - 24;
      var rightCornerX = pRect.right + 24;
      var topY = pRect.top;

      if (x >= anchor.x && x <= rightCornerX) {
        var tR = (x - anchor.x) / Math.max(1, rightCornerX - anchor.x);
        return y >= anchor.y + (topY - anchor.y) * tR - 4;
      }
      if (x < anchor.x && x >= leftCornerX) {
        var tL = (anchor.x - x) / Math.max(1, anchor.x - leftCornerX);
        return y >= anchor.y + (topY - anchor.y) * tL - 4;
      }
      return false;
    }

    function scheduleNavClose(item, delayMs) {
      clearNavCloseTimer();
      navCloseTimer = setTimeout(function () {
        navCloseTimer = null;
        var panel = item.querySelector(".nav-dd, .nav-mega");
        if (!item.matches(":hover") && (!panel || !panel.matches(":hover"))) {
          closeNavDropdowns(null);
        }
      }, delayMs);
    }

    navDropdowns.forEach(function (item) {
      var trig = item.querySelector(".nav-trigger");
      var panel = item.querySelector(".nav-dd, .nav-mega");
      if (!trig) return;

      item.addEventListener("mouseenter", function (e) {
        if (window.innerWidth <= 1100) return;
        if (activeNavItem && activeNavItem !== item && isInNavAimZone(e.clientX, e.clientY, activeNavItem)) {
          return;
        }
        openNavDropdown(item, e.clientX, e.clientY);
      });

      item.addEventListener("mousemove", function (e) {
        if (window.innerWidth <= 1100 || activeNavItem !== item) return;
        clearNavCloseTimer();
        if (panel) {
          var pr = panel.getBoundingClientRect();
          if (e.clientY >= pr.top && e.clientX >= pr.left && e.clientX <= pr.right) {
            hasEnteredNavPanel = true;
          } else if (e.clientY <= pr.top) {
            lastNavPoint = { x: e.clientX, y: e.clientY };
          }
        }
      });

      item.addEventListener("mouseleave", function (e) {
        if (window.innerWidth <= 1100 || activeNavItem !== item) return;
        var rel = e.relatedTarget;
        if (rel && item.contains(rel)) return;
        var inAim = isInNavAimZone(e.clientX, e.clientY, item);
        scheduleNavClose(item, inAim ? 350 : 120);
      });

      if (panel) {
        panel.addEventListener("mouseenter", function () {
          clearNavCloseTimer();
          hasEnteredNavPanel = true;
        });
      }

      trig.addEventListener("click", function (e) {
        if (trig.getAttribute("href") === "#") {
          e.preventDefault();
          var isOpen = !item.classList.contains("open");
          if (isOpen) {
            openNavDropdown(item, e.clientX, e.clientY);
          } else {
            closeNavDropdowns(null);
          }
        }
      });
    });

    document.addEventListener(
      "mousemove",
      function (e) {
        if (!activeNavItem || window.innerWidth <= 1100) return;
        if (activeNavItem.contains(e.target)) {
          clearNavCloseTimer();
          return;
        }
        if (isInNavAimZone(e.clientX, e.clientY, activeNavItem)) {
          scheduleNavClose(activeNavItem, 350);
          return;
        }
        var siblingLink =
          e.target && e.target.closest && e.target.closest("#nav .links > a, #nav .links .nav-item.has-dd");
        if (siblingLink && !activeNavItem.contains(siblingLink)) {
          closeNavDropdowns(null);
        }
      },
      { passive: true }
    );

    document.addEventListener("click", function (e) {
      if (!e.target.closest("#nav .links .nav-item.has-dd")) {
        closeNavDropdowns(null);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeNavDropdowns(null);
      }
    });

    var mobileMenuBtn = document.getElementById("mobileMenuBtn");
    var mobileDrawer = document.getElementById("mobileDrawer");
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.onclick = function () {
        var isOpen = mobileDrawer.classList.toggle("open");
        mobileMenuBtn.textContent = isOpen ? "✕" : "☰";
        document.body.style.overflow = isOpen ? "hidden" : "";
      };
      mobileDrawer.querySelectorAll("a").forEach(function (a) {
        a.onclick = function () {
          mobileDrawer.classList.remove("open");
          mobileMenuBtn.textContent = "☰";
          document.body.style.overflow = "";
        };
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeaderNav);
  } else {
    initHeaderNav();
  }
})();
