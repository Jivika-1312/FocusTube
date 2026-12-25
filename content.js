function handleYouTubeAds() {
  const video = document.querySelector("video");
  const adContainer = document.querySelector(
    ".ad-showing, .ytd-player-legacy-desktop-watch-renderer",
  );

  const player = document.querySelector("#movie_player");

  if (player && player.classList.contains("ad-showing")) {
    if (video && !isNaN(video.duration)) {
      video.currentTime = video.duration;
    }

    const skipButton = document.querySelector(
      ".ytp-ad-skip-button, .ytp-skip-ad-button, button.ytp-ad-skip-button-modern",
    );
    if (skipButton) {
      skipButton.click();
    }
  }

  const adBanners = document.querySelectorAll(
    "#player-ads, ytd-ad-slot-renderer, ytd-companion-slot-renderer",
  );
  adBanners.forEach((banner) => {
    banner.style.display = "none";
  });
}

function handleYoutubeShorts() {
  const shortsShelves = document.querySelectorAll(
    "ytd-rich-shelf-renderer[is-shorts], ytd-reel-shelf-renderer",
  );

  shortsShelves.forEach((shelf) => {
    shelf.style.display = "none";
  });

  const shortsElement = document.querySelectorAll(".ytd-shorts");

  shortsElement.forEach((element) => {
    element.style.display = "none";
  });

  const sidebarNavItems = document.querySelectorAll(
    "ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer",
  );

  sidebarNavItems.forEach((item) => {
    const titleSpan = item.querySelector("yt-formatted-string");

    if (titleSpan) {
      let text = titleSpan.textContent.trim();

      if (text !== "Home") {
        item.remove();
      }
    }
  });

  const gridShelves = document.querySelectorAll(
    ".ytGridShelfViewModelGridShelfRow",
  );

  gridShelves.forEach((boxy) => {
    boxy.style.display = "none";
  });
}

function removeComments() {
  const commentBox = document.querySelector("#comments, ytd-comments");
  if (commentBox) {
    commentBox.remove();
  }
}

function removeSearchHeader() {
  const header = document.querySelector(
    ".ytd-search-header-renderer",
    "#chip-bar",
  );
  if (header) {
    header.remove();
  }
}

function hideRelatedVideos() {
  const relatedSection = document.querySelectorAll("#related");
  relatedSection.forEach((videos) => {
    videos.style.display = "none";
  });
}

function executeAllBlockers() {
  handleYouTubeAds();
  handleYoutubeShorts();
  removeComments();
  removeSearchHeader();
  hideRelatedVideos();
}

const observer = new MutationObserver(() => {
  executeAllBlockers();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["class"],
});
