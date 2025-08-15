
const boxes = document.querySelectorAll('.box');
const body = document.querySelector("body");

boxes.forEach(function(box) {
    // Set the box color based on its id
    box.style.backgroundColor = box.id;

    // Change background when clicked
    box.addEventListener('click', function(e) {
        body.style.backgroundColor = e.target.id;
    });
});

