let gradientShader;
function setup() {
    createCanvas(800, 600);
    gradientShader = buildFilterShader(gradient);
}
function gradient() {
    filterColor.begin();
    let start = [0.1, 0.1];

    let end = [mouseX, mouseY] / [width, height];
    let startToPixel = length(filterColor.texCoord - start);
  let startToEnd = length(end - start);
  let gradientProgress = map(
    startToPixel,
    0,
    startToEnd,
    0,
    1,
    true
  );
  let outColor = lerpColor(
    color('rgb(94, 21, 116)'),
    color('#602bff'),
    gradientProgress
  );
  filterColor.set(outColor);
  filterColor.end();
}
function draw() {
    fill(255, 0, 0)
    filter(gradientShader);
    circle(200, 300, 100);
    circle(300, 400, 100);
    circle(400, 300, 100); 
    circle(500, 400, 100);

}
