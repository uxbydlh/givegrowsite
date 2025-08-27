document.getElementById('go_to').addEventListener("change", goToPageAndResetDefault)

function fix_selector(evt){
		var go_to = document.getElementById('go_to');
		go_to.selectedIndex = 0; //reset to the default value before leaving the current page
	};

window.addEventListener("pagehide", fix_selector, false);

function goToPageAndResetDefault() {
		var go_to = document.getElementById('go_to');
		var go_to_page = go_to.value;
		go_to.selectedIndex = 0; //reset to default value before leaving current page
		window.open(go_to_page, "_top");
	}