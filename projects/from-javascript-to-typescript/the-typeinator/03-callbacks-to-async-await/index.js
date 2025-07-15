// Put your checkEmotion and speak functions here! ✨
// See ./original.js for their older JavaScript code.

function resolveEmotion1sec(knownEmotions, emotion) {
	return new Promise((resolve) => {
		setTimeout(() => resolve(knownEmotions.has(emotion)), 1000);
	});
}

async function checkEmotion(knownEmotions, emotion) {
	console.log("checking");

	const result = await resolveEmotion1sec(knownEmotions, emotion);
	return result;
}

async function speak(knownEmotions, newEmotion, phrase) {
	try {
		const hasEmotion = checkEmotion(knownEmotions, newEmotion);

		if (hasEmotion) return `"${phrase}" (${newEmotion})`;
		else
			return new Error(`Does not compute. I do not understand ${newEmotion}.`);
	} catch (erorr) {
		throw error;
	}
}

module.exports.checkEmotion = checkEmotion;
module.exports.speak = speak;
