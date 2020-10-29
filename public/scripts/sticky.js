document.addEventListener('DOMContentLoaded', function() {
  // When the event DOMContentLoaded occurs, it is safe to access the DOM

  // When the user scrolls the page, execute myFunction 
  window.addEventListener('scroll', fixedNav);
// window.addEventListener('scroll', fixedSNav);
  // Get the navbar
    const nav = document.querySelector('#nav-content'); 
    // const sideNav = document.querySelector('#nav-create-manage');
  // Get the offset position of the navbar
    let navTop = nav.offsetTop;
    // let sideTop = sideNav.offsetTop;

  // Add the sticky class to the navbar when you reach its scroll position. 
  // Remove "sticky" when you leave the scroll position

//     function fixedSNav() {
//         if (window.pageYOffset >= sideTop) {
//             console.log('side stick');
//         } else {
//             console.log('side not sitck');
//         }
//         if (window.pageYOffset >= sideTop) {
//             sideNav.classList.add('sticky');
//         } else {
//             sideNav.classList.remove('sticky');
//         }
//    } 
    
  function fixedNav() {
    if (window.pageYOffset >= navTop) {
      console.log("sticky");
    } else {
      console.log("Not sticky");
    }
    if (window.pageYOffset >= navTop) {
      nav.classList.add("sticky");
    } else {
      nav.classList.remove("sticky");
    }
  }

  /*Toggle between adding and removing the "responsive" class to topnav
  when the user clicks on the icon*/

  function myFunctionForResponsive() {
      nav.classList.toggle('responsive');
    //   sideNav.classList.toggle('responsive');
  }
})