const FONT_CONTROL_CONTAINER_CLASS = "fontControlContainer";
const FONT_CONTROL_CLASS = "fontControl";

function applyFontFamily(fontFamily) {
}

const REGULAR_FONTS = [
	'Noto Color Emoji',
	'Segoe UI Emoji',
	'FrankMoji',
	'OpenMoji',
];
function convertName(s) {
	return s.replaceAll(/[^A-Za-z]/g, '');
}
ALL_EMOJI_SQUARES = [ "⬛", "⬜", "🟥", "🟦", "🟧", "🟨", "🟩", "🟪", "🟫" ];
function createRegularFontOption(rf) {
	return {
		fontFamily: rf,
		bodyClass: convertName(rf),
		squares: ALL_EMOJI_SQUARES,
		blackAndWhite: false,
	};
}
const FONT_OPTIONS = [];
for (const rf of REGULAR_FONTS) {
	FONT_OPTIONS.push(createRegularFontOption(rf));
}
FONT_OPTIONS.push({
	fontFamily: '"Noto Emoji", "Noto Color Emoji"',
	bodyClass: 'NotoEmoji',
	squares: ALL_EMOJI_SQUARES,
	blackAndWhite: true,
});
FONT_OPTIONS.push({
	fontFamily: 'Unifont, UnifontUpper',
	bodyClass: 'Unifont',
	squares: [ "⬛" ],
	blackAndWhite: true,
});

const FALLBACK = FONT_OPTIONS.map(fo => fo.fontFamily).join(', ');
let selectedOption = null;
function createOption(fontOption, selectedFontListener) {
	const o = document.createElement('input');
	o.type = 'radio';
	o.name = 'fontFamily';
	o.id = fontOption.fontFamily;
	o.addEventListener("change", (event) => {
		if (selectedOption !== null) {
			document.body.classList.remove(selectedOption.bodyClass);
		}
		event.preventDefault();
		console.log(JSON.stringify(fontOption));
		document.body.style.fontFamily = fontOption.fontFamily + ', ' + FALLBACK;
		document.body.classList.add(fontOption.bodyClass);
		selectedOption = fontOption;
		selectedFontListener(fontOption);
	});
	return o;
}

function createLabel(fontOption, blackAndWhiteColor, sampleEmojiText) {
	const label = document.createElement('label');
	label.htmlFor = fontOption.fontFamily;
	label.style.fontFamily = fontOption.fontFamily;
	if (fontOption.blackAndWhite) {
		label.style.color = blackAndWhiteColor;
	}
	label.append(document.createTextNode(sampleEmojiText));
	return label;
}

function addFontControl(sampleEmojiText, blackAndWhiteColor, selectedFontListener) {
	const maybe = document.querySelector(`.${FONT_CONTROL_CLASS}`);
	if (maybe) {
		return;
	}
	const container = document.querySelector(`.${FONT_CONTROL_CONTAINER_CLASS}`);
	const div = document.createElement('div');
	for (const fo of FONT_OPTIONS) {
		div.append(createOption(fo, selectedFontListener));
		div.append(createLabel(fo, blackAndWhiteColor, sampleEmojiText));
	}
	container.appendChild(div);
}
