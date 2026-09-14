c = 512;
function setup() {//The setup function is called once when the program starts. It is used to define initial environment properties such as screen size and background color and to load media such as images and fonts as the program starts.
    createCanvas(c, c);//creates a canvas of 512 by 512 pixels
    colorMode(HSB, 360, 100, 100);//sets the color mode to HSB (Hue, Saturation, Brightness) with a range of 0-360 for hue and 0-100 for saturation and brightness
    noStroke();
}

function draw() {
    translate(c / 2, c / 2);//translates the origin point of the canvas to the center of the canvas, so that the spiral effect is drawn from the center of the canvas
    i = frameCount;//a variable that counts the frames drawn since the programme has started, 
    while (i-- > 1) {
        fill((i * 5 + frameCount) % 360, 80, 100);//sets the fill color of the rectangles drawn based on the value of i and the frame count, creating a gradient effect as the rectangles are drawn in a circular motion around the origin point
        rotate(11);//rotates the canvas by 1 degree for each iteration of the while loop, creating a spiral effect as the rectangles are drawn in a circular motion around the origin point
        rect(c++ % i,//takes the value of c and calculates the shifting remainder of the x-coordinate, it then increases it by 1 so the y-coordinate calculation
             c-- % i,//takes the value of c and calculates the shifting remainder of the y-coordinate, it then decreases it by 1 so the x coordinate calculation quickly changes and creates a spiral effect
             1,// the width of the rectangle drawn is 1 pixel
             1); // limits height of rectangle to the number of pixels
    }
}//The while loop is used to create a spiral effect by drawing multiple rectangles at different angles and positions. The loop continues until the value of i is greater than 1, which means that it will draw a certain number of rectangles based on the frame count. The rotation and shifting of the coordinates create the illusion of a spiral pattern as the rectangles are drawn in a circular motion around the origin point.
