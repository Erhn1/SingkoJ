/* START OF HEADER SCROLL FUNCTION */
const header = document.querySelector('header');
document.addEventListener('DOMContentLoaded', function() {
    window.addEventListener('scroll', function() {
        const homeSecondPage = document.querySelector('.hiw-section');
        const homeSecondPageRect = homeSecondPage.getBoundingClientRect();

        // Check if the top of hiw-section is in the top of the viewport
        if (homeSecondPageRect.top <= 0) {
            header.classList.add('scrolled'); // Add the 'scrolled' class
        } else {
            header.classList.remove('scrolled'); // Remove the 'scrolled' class
        }
    });
});
/* END OF HEADER SCROLL FUNCTION */

/* START OF MENU FUNCTION */
document.getElementById('menu-btn').addEventListener('click', function() {
    var div = document.getElementById('menu-content');
    if (div.style.display === 'none') {
      div.style.display = 'block';
    } else {
      div.style.display = 'none';
    }
});
/* END OF MENU FUNCTION */

/* START OF FAQs FUNCTION */
const faqs = document.querySelectorAll(".faq");
faqs.forEach(faq => {
  faq.addEventListener("click", () => {
    faq.classList.toggle("active");
  })
})
/* END OF FAQs FUNCTION */

/* START OF RENT FORM FUNCTION */
/*Forms JS*/
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("multi-step-form");
  const steps = form.querySelectorAll(".card");
  const nextButtons = form.querySelectorAll("[data-next]");
  const prevButtons = form.querySelectorAll("[data-previous]");
  const modal = document.getElementById("form-container");
  const progressBar = document.querySelector(".progress-bar");

  function showStep(stepIndex) {
      steps.forEach((step, index) => {
          step.classList.toggle("active", index === stepIndex);
      });
      updateProgress(stepIndex + 1);
  }

  function updateProgress(step) {
      const percent = ((step - 1) / (steps.length - 1)) * 100;
      progressBar.style.width = percent + '%';
  }

  nextButtons.forEach(button => {
    button.addEventListener("click", () => {
        const currentStep = form.querySelector(".card.active");
        const currentStepIndex = parseInt(currentStep.getAttribute("data-step"));
        const nextStep = form.querySelector(`.card[data-step="${currentStepIndex + 1}"]`);

        if (nextStep) {
            currentStep.classList.remove("active");
            nextStep.classList.add("active");
            updateProgress(currentStepIndex + 2);
        }
    });
});

  prevButtons.forEach(button => {
      button.addEventListener("click", () => {
          const currentStep = form.querySelector(".card.active");
          const currentStepIndex = parseInt(currentStep.getAttribute("data-step"));
          const prevStep = form.querySelector(`.card[data-step="${currentStepIndex - 1}"]`);
              
          if (prevStep) {
            currentStep.classList.remove("active");
            prevStep.classList.add("active");
            updateProgress(currentStepIndex);
          }
      });
  });

  // Get the buttons that open the modal
  var rentNowButtons = document.querySelectorAll(".rent-btn, .vehicle-rent");

  rentNowButtons.forEach(btn => {
      btn.addEventListener("click", function(event) {
          event.preventDefault();
          modal.style.display = "block";
          document.body.classList.add('no-scroll');
      });
  });

  // Event listener for closing the modal
  const closeButton = modal.querySelector(".close");
  if (closeButton) {
      closeButton.addEventListener("click", () => {
          modal.style.display = "none";
          document.body.classList.remove('no-scroll');
      });
  }

  // Optional: Add event listener to close modal when clicking outside
  window.addEventListener("click", function(event) {
      if (event.target === modal) {
          modal.style.display = "none";
          document.body.classList.remove('no-scroll');
      }
  });

  // Event listener for form submission
  form.addEventListener("submit", function(event) {
      event.preventDefault();
      // Optionally add any pre-submission logic here
      form.submit();

      // Reset the form fields
      form.reset();

      // Reset to the first step
      showStep(0);

      // Close the modal if necessary
      modal.style.display = "none";
      document.body.classList.remove('no-scroll');
      header.style.display = "block"

      // Optionally add any post-submission logic here
  });

  // Initial call to show the first step and reset progress bar
  showStep(0);
});

/*Progress Tracker*/

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('multi-step-form');
  const cards = form.querySelectorAll('.card');
  const progressBar = document.querySelector('.progress-bar');
  let currentStep = 1;

  updateProgress(currentStep);

  function updateProgress(step) {
      const percent = ((step - 1) / (cards.length - 1)) * 100;
      progressBar.style.width = percent + '%';
  }

  function showCard(step) {
      cards.forEach(card => {
          card.classList.remove('active');
          if (parseInt(card.getAttribute('data-step')) === step) {
              card.classList.add('active');
          }
      });
      updateProgress(step);
  }

  form.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-next')) {
          currentStep++;
          showCard(currentStep);
      } else if (e.target.hasAttribute('data-previous')) {
          currentStep--;
          showCard(currentStep);
      }
  });

  // Additional handling for form submission and closing modal
});
  // Get references to the select elements
  const planChoice = document.getElementById('plan_choice');
  const sched = document.getElementById('sched');

  // Event listener for when plan_choice changes
  planChoice.addEventListener('change', function() {
      // Clear existing options
      sched.innerHTML = '<option value="">Select Driving Plan</option>';

      // Depending on the selected option in plan_choice, populate sched dropdown
      if (planChoice.value === 'Self Drive') {
          sched.innerHTML += `
              <option value="12 Hours - ₱1,500">12 Hours - ₱1,500</option>
              <option value="24 Hours - ₱2,500">24 Hours - ₱2,500</option>
          `;
      } else if (planChoice.value === 'With Driver') {
          sched.innerHTML += `
              <option value="12 Hours - ₱2,500">12 Hours - ₱2,500</option>
              <option value="24 Hours - ₱3,500">24 Hours - ₱3,500</option>
          `;
      }

      // Show or hide the sched dropdown based on selection
      if (planChoice.value === '') {
          sched.style.display = 'none';
      } else {
          sched.style.display = 'inline-block'; // or 'block' depending on your layout
      }
  });
/* END OF RENT FORM FUNCTION */

/* START OF CONTACT FORM FUNCTION */
const nameInput = document.getElementById("cf-name");
const emailInput = document.getElementById("cf-email");
const messageInput = document.getElementById("cf-message");

function validateCF() {
    let isValid = true;

    if (nameInput.value === "" || /\d/.test(nameInput.value)) {
        isValid = false;
    }
    if (emailInput.value === "" || !emailInput.value.includes("@")) {
        isValid = false;
    }
    if (messageInput.value === "") {
        isValid = false;
    }
    return isValid;
}

function clearInputs() {
    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
}
const tyPopup = document.querySelector(".container-contact-ty-popup");
const showTYPopup = document.querySelector(".submit-contact");

showTYPopup.addEventListener("click", e => {
    if (validateCF()) {
        tyPopup.style.display = 'block';
        document.body.classList.add('no-scroll');
        header.style.display = 'none';
    } else {
        alert("Please fill in all fields correctly.");
    }
});

const btnReturn = document.querySelector(".back-to-site");

btnReturn.addEventListener("click", e => {
    tyPopup.style.display = 'none';
    document.body.classList.remove('no-scroll');
    header.style.display = 'block';
    clearInputs() 
});
/* END OF CONTACT FORM FUNCTION */



