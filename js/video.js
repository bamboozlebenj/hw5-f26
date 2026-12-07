var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	console.log("Autoplay is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);

	// play button
	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		document.querySelector("#volume").innerHTML = document.querySelector("#slider").value + "%";
	});

	// pause button
	document.querySelector("#pause").addEventListener("click", function() {
		console.log("Pause Video");
		video.pause();
	});

	// slow down by 10%
	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate = video.playbackRate * 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	// speed up (dividing by 0.9 undoes the slow down)
	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate = video.playbackRate / 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	// skip ahead 10 seconds, go back to start if past the end
	document.querySelector("#skip").addEventListener("click", function() {
		if (video.currentTime + 10 >= video.duration) {
			video.currentTime = 0;
			console.log("Going back to beginning");
		}
		else {
			video.currentTime = video.currentTime + 10;
		}
		console.log("Current location is " + video.currentTime);
	});

	// mute and unmute
	document.querySelector("#mute").addEventListener("click", function() {
		if (video.muted == false) {
			video.muted = true;
			this.innerHTML = "Unmute";
			console.log("Muted");
		}
		else {
			video.muted = false;
			this.innerHTML = "Mute";
			console.log("Unmuted");
		}
	});

	// volume slider
	document.querySelector("#slider").addEventListener("change", function() {
		video.volume = this.value / 100;
		document.querySelector("#volume").innerHTML = this.value + "%";
		console.log("Volume is " + video.volume);
	});

	// old school style
	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
		console.log("Old school on");
	});

	// back to original
	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
		console.log("Old school off");
	});

});
