 function getJoke() {
  $("#setup").text("");
  $("#punchline").text("");
  $("#error").text("");
  $.ajax({
    url: "https://official-joke-api.appspot.com/random_joke",
    method: "GET",
    dataType: "json",
    success: function(data) {
      displayJoke(data);
    },
    error: function() {
      $("#error").text("😢 Couldn’t fetch a joke, try again!");
    }
  });
}
function displayJoke(joke) {
  $("#setup").text(joke.setup);
  $("#punchline").text(joke.punchline);
}
$(document).ready(function() {
  $("#getJokeBtn").click(getJoke);
  $("#nextJokeBtn").click(getJoke);
});
