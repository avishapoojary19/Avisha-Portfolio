$(function () {
  const pages = {
    home: $("#page-home"),
    resume: $("#page-resume"),
    biodata: $("#page-biodata")
  };

  function showPage(pageName) {
    if (!pages[pageName]) pageName = "home";
    $(".page").removeClass("active-page");
    pages[pageName].addClass("active-page");
    $(".nav-link").removeClass("active");
    $('.nav-link[data-page="' + pageName + '"]').addClass("active");
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#" + pageName);
  }

  $(".nav-link, .brand").on("click", function (event) {
    event.preventDefault();
    showPage($(this).data("page") || "home");
  });

  $("[data-go]").on("click", function () {
    showPage($(this).data("go"));
  });

  $(".menu-toggle").on("click", function () {
    const isOpen = $(".nav-links").hasClass("open");
    $(".nav-links").toggleClass("open");
    $(this).attr("aria-expanded", String(!isOpen));
  });

  const initialPage = window.location.hash.replace("#", "");
  showPage(pages[initialPage] ? initialPage : "home");
  $("#year").text(new Date().getFullYear());
});
