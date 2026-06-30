function getQueryParam(key) {
  var params = new URLSearchParams(window.location.search);
  return params.get(key) || "0";
}

var score = getQueryParam("score");
document.getElementById("scoreValue").textContent = score;

document.getElementById("shareBtn").addEventListener("click", function() {
  var url = window.location.href;
  if (navigator.share) {
    navigator.share({
      title: 'Maze Game Score',
      text: 'I finished the maze in ' + score + ' steps!',
      url: url
    });
  } else {
    prompt('Copy your score link:', url);
  }
});
