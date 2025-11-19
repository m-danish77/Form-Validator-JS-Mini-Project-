const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');

// Show Success Outline
function showSuccess(input) {
  const formControl = input.parentElement;
  formControl.className = 'form-control success';
}

// Show input Error & Error Outline
function showError(input, message) {
  const formControl = input.parentElement;
  formControl.className = 'form-control error';
  const small = formControl.querySelector('small');
  small.innerText = message;
}

// Check email is valid
function checkEmail(input) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (re.test(input.value.trim())) {
    showSuccess(input);
  } else {
    showError(input, 'Email is not valid')
  }
}

// Check Required fields
function checkRequired(inputArr) {
  inputArr.forEach(input => {
    if (input.value.trim() === '') {
      showError(input, `${getFieldName(input)} is Required`)
    } else {
      showSuccess(input);
    }
  });
}

// Get fieldname
function getFieldName(input) {
  return input.id.slice(0, 1).toUpperCase() + input.id.slice(1);
}

// Check Input Length
function checkLength(input, min, max) {
  if (input.value.length < min) {
    showError(input, `${getFieldName(input)} must be at least ${min} characters`)
  } else if (input.value.length > max) {
    showError(input, `${getFieldName(input)} must be less than ${max} characters`)
  } else {
    showSuccess(input);
  }
}

// Check Password Match
function checkPaswwordsMatch(input1, input2) {
  if (input1.value !== input2.value) {
    showError(input2, 'Passwords don not match')
  }
}


// Event Listeners
form.addEventListener('submit', (e) => {
  e.preventDefault();

  checkRequired([username, email, password, password2]);

  if (username.value.trim() !== '') {
    checkLength(username, 5, 15);
  }

  if (email.value.trim() !== '') {
    checkEmail(email);
  }

  if (password.value.trim() !== '') {
    checkLength(password, 6, 20);
  }

  if (password.value.trim() !== '' && password2.value.trim() !== '') {
    checkPaswwordsMatch(password, password2);
  }
})
