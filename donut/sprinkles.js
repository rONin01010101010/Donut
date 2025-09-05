let x = 20.00;
let y = 15.00;
let z = 40.00;
let height = 100;
let width = 100;
let focalLength = 500; 
let R1 = 5; 
let R2 = 7; 
let phi = 3.14;
let theta = 2 * 3.14; 
let zBuffer = 1 / z ;
const A = 50; 
const B  = 70; 
const canvas = document.getElementById('canvas')
const context = canvas.getContext("2d");
const cosTheta = Math.cos(theta);
const cosPhi = Math.cos(phi);
const cosB = Math.cos(B);
const sinA = Math.sin(A);
const sinTheta = Math.sin(theta);
const sinPhi = Math.sin(phi);
const cosA = Math.cos(A);
const sinB = Math.sin(B); //MAKE A AND B ANGLE VARIABLES
let K1 = 500;
let K2 = 100;


//put this into a single function 
function Donut( ) {
	
   context.clearRect(0,0,canvas.width, canvas.height); 
  
   //draws circle 
   let circle_x = (R2 + R1 * cosTheta) * (cosB * cosPhi + sinA * sinB * sinPhi) - R1 * cosA * sinB * sinTheta; 
   let circle_y = (R2 + R1 * cosTheta) * (cosTheta * sinB - cosB * sinA* sinPhi) + R1 * cosA * cosB * sinTheta;
   let circle_z = cosA * (R2 + R1 * cosTheta) * sinPhi + R1 * sinA * sinTheta; 
   let circle = circle_x * circle_y * circle_z; //it's either multiply or add figure it out 
   let screen_x = K1 * circle_x / K2 + z; 
   let screen_y = K1 * circle_y / K2 + z; 
   
   let x_center = width/2; 
   let y_center = height/2;

   //should rotate torus around y-axis to form donut
    context.beginPath();
    context.arc(screen_x,screen_y,R1,0,2 * Math.PI);
    context.stroke();
    context.rotate(circle);

   context.restore();
   requestAnimationFrame(Donut);

}

requestAnimationFrame(Donut);

Donut();