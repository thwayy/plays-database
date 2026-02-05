// jQuery script to add/remove input fields

/* based on code snippet from codepen 
@reference https://codepen.io/wailaw/pen/VWQZbb
Because of my unfamiliarity with jQuery syntax, I referenced the structure from this codepen and adapted it 
to my html structure. The addition of the limit mechanism is my own work. I also changed .append() from 
the reference to .last().after() due to the nested nature of my div tags
*/

$(document).ready(function () {
  // functionality for 'cast' field group
  const maxInputs = 10; 
  $(".add-cast").click(function (e) {
    if ($(".cast-input").length < maxInputs) {
      $(".cast-input").last().after(` <div class="cast-input">
                <input type="text" name="cast[]" id="cast" minlength="2" maxlength="30" required>
                <button class="delete-cast" type="button">-</button>
                </div>`);
    } else {
      alert("Only " + maxInputs + " fields are allowed");
    }
  });
  $("body").on("click", ".delete-cast", function (e) {
    if ($(".cast-input").length > 1) {
      $(".cast-input").last().remove();
    }
  });
  // functionality for 'creators' field group
  const maxGroup = 10;
  $(".add-creator").click(function (e) {
    if ($(".role-name-group").length < maxGroup) {
      $(".role-name-group").last().after(`<div class="role-name-group">
            <label>Role:</label>
            <select name="creatorRole[]" required>
            <option value="writer">writer</option>
            <option value="director">director</option>
            <option value="composer">composer</option>
            </select>
            <label>Name:</label>
            <input type="text" name="creatorName[]" minlength="2" maxlength="30" required/>
            <button class="delete-creator" type="button">-</button></div>`);
    } else {
      alert("Only " + maxGroup + " fields are allowed");
    }
  });
  $("body").on("click", ".delete-creator", function (e) {
    if ($(".role-name-group").length > 1) {
      $(".role-name-group").last().remove();
    }
  });
});
