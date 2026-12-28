// JavaScript feature 1: live date and time
function showTime() {
  document.getElementById("clock").textContent = new Date().toLocaleString(
    "en-IN",
  );
}
showTime();
setInterval(showTime, 1000);

$(function () {
  // jQuery effects: slideToggle, fadeIn, animate
  $("#about-btn").click(function () {
    $("#about").slideToggle();
  });
  $(".toggle").click(function () {
    const open = $(this).attr("aria-expanded") !== "true";
    $(this)
      .attr("aria-expanded", open)
      .closest(".offer")
      .find("p")
      .slideToggle();
  });
  $(".qty").each(function () {
    $(this)
      .wrap('<span class="step"></span>')
      .before(
        '<button type="button" data-d="-1" aria-label="Remove one">−</button>',
      )
      .after(
        '<button type="button" data-d="1" aria-label="Add one">+</button>',
      );
  });
  $(".step button").click(function () {
    const q = $(this).siblings(".qty");
    q.val(
      Math.max(0, (parseInt(q.val()) || 0) + Number($(this).data("d"))),
    ).trigger("input");
  });
  $(".qty").on("input", function () {
    $("#bill-btn").click();
  });
  $(".filter").click(function () {
    $(".filter").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    $(".item").hide();
    $("." + $(this).data("f")).fadeIn();
  });

  // JavaScript feature 2: bill calculator
  $("#bill-btn").click(function () {
    let total = 0;
    $(".qty").each(function () {
      total += Math.max(0, parseInt(this.value) || 0) * $(this).data("price");
    });
    const gst = total * 0.05;
    $("#bill")
      .hide()
      .text(
        "Food ₹" +
          total +
          " + GST 5% ₹" +
          gst.toFixed(2) +
          " = ₹" +
          (total + gst).toFixed(2),
      )
      .fadeIn();
  });

  // JavaScript feature 3: form validation
  $("#res").submit(function (e) {
    e.preventDefault();
    const name = $("#name").val().trim(),
      phone = $("#phone").val(),
      date = $("#date").val(),
      guests = Number($("#guests").val());
    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
    let error = "";
    if (name.length < 3) error = "Enter your name (at least 3 letters).";
    else if (!/^[6-9]\d{9}$/.test(phone))
      error = "Enter a 10-digit mobile number.";
    else if (!date || date < today) error = "Choose today or a later date.";
    else if (!Number.isInteger(guests) || guests < 1 || guests > 20)
      error = "Guests must be 1 to 20.";
    $("#res input").removeAttr("aria-invalid");
    const bad = { Ent: "#name", Cho: "#date", Gue: "#guests" };
    if (error)
      $(error.includes("mobile") ? "#phone" : bad[error.slice(0, 3)])
        .attr("aria-invalid", "true")
        .focus();
    $("#msg")
      .attr("class", error ? "note bad" : "note good")
      .text(
        error ||
          "Table request noted for " + name + " on " + date + " (demo only).",
      );
    $("main section")
      .animate({ opacity: 0.5 }, 150)
      .animate({ opacity: 1 }, 150);
  });
});
