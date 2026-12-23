"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");
const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

if (menuToggle && primaryMenu) {
	menuToggle.closest(".site-header").classList.add("has-mobile-menu");
	menuToggle.hidden = false;
	const mobileNavigation = window.matchMedia("(max-width: 680px)");

	const setMenuOpen = (isOpen) => {
		menuToggle.setAttribute("aria-expanded", String(isOpen));
		primaryMenu.classList.toggle("is-open", isOpen);
	};

	menuToggle.addEventListener("click", () => {
		const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
		setMenuOpen(!isOpen);
	});

	primaryMenu.addEventListener("click", (event) => {
		if (event.target.closest("a")) {
			setMenuOpen(false);
		}
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
			setMenuOpen(false);
			menuToggle.focus();
		}
	});

	mobileNavigation.addEventListener("change", (event) => {
		if (!event.matches) {
			setMenuOpen(false);
		}
	});
}

if (enquiryForm && formStatus) {
	const formControls = enquiryForm.querySelector(".form-controls");
	const submitButton = enquiryForm.querySelector("[type=submit]");
	if (formControls) {
		formControls.disabled = false;
	}
	if (submitButton) {
		submitButton.disabled = false;
	}

	enquiryForm.addEventListener("submit", (event) => {
		event.preventDefault();
		formStatus.textContent = "Demo only: your details have not been sent or saved.";
	});
}
