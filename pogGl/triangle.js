var vertexShaderText =[
'precision mediump float;',
'',
'attribute vec2 vertPosition;',
//Attribute for rainbow
'attribute vec3 vertColor;',
'varying vec3 fragColor;',
'',
'void main()',
'{',
'fragColor = vertColor;',
//vec 4 = x,y,z,w
//x and y from vertPosition
//z = depth
//w = 1/(depth)
' gl_Position = vec4(vertPosition, 0.0, 1.0);',
'}'
] .join('\n');

var fragmentShaderText =
[
'precision mediump float;',
'',
'varying vec3 fragColor;',
'void main()',
'{',
' gl_FragColor = vec4(fragColor, 1.0);',
'}'
].join('\n');

var initPogGl = function() {
  console.log("pogGl initialized");

//init webGL
var canvas = document.getElementById("pogCanvas");
var gl = canvas.getContext("webgl");
if (!gl) {
  console.log("falling back on experimental-webgl");
  gl = canvas.getContext("experimental-webgl");
}
if (!gl) {
  alert("Your browser does not support WebGL AKA: get firefox");
}

//Done with init now do object adjustments
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
gl.viewport(0, 0, window.innerWidth, window.innerHeight);

//Pick ur paint
gl.clearColor(1.00, 0.6, 0.4, 1.0);
//stores pixel
gl.clear(gl.COLOR_BUFFER_BIT);
//store how deep / order on page
gl.clear(gl.DEPTH_BUFFER_BIT);

//create shaders
var vertexShader = gl.createShader(gl.VERTEX_SHADER);
var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);

gl.shaderSource(vertexShader, vertexShaderText);
gl.shaderSource(fragmentShader, fragmentShaderText);

gl.compileShader(vertexShader);
gl.compileShader(fragmentShader);

if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
    console.error('ERROR compiling vertex', gl.getShaderInfoLog(vertexShader));
    return;
}

if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
    console.error('ERROR compiling vertex', gl.getShaderInfoLog(fragmentShader));
    return;
}

//COMPILE THEN LINK

//Create prgram is the whole card and shader are compoennts
var program = gl.createProgram();
gl.attachShader(program, vertexShader);
gl.attachShader(program, fragmentShader);
gl.linkProgram(program);
if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('ERROR linking program', gl.getProgramInfoLog(program));
    return;
}
gl.validateProgram(program);
if (!gl.getProgramParameter(program, gl.VALIDATE_STATUS)) {
    console.error('ERROR validating program', gl.getProgramInfoLog(program));
    return;
}

//
//Create Bugger
//set info for graphics card to use
var triangleVertices =
//This sits on RAM until bufferData is called
[//X, Y,                R, G, B
0.0, 0.5,      1.0, 0.0, 0.1,
-0.5, -0.5, 0.6, 0.4, 0.6,
0.5, -0.5 , 0.4, 0.6, 1.0
];

var triangleVertexBufferObject = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, triangleVertexBufferObject);
//JS send sout 64bit float but webGL only takes 32 bit
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(triangleVertices), gl.STATIC_DRAW);
//gl.STATIC_DRAW = data is not changing
//gl.DYNAMIC_DRAW = data is changing
//gl.STREAM_DRAW = data is changing every frame

var positionAttribLocation = gl.getAttribLocation(program, 'vertPosition');
var colorAttribLocation = gl.getAttribLocation(program, 'vertColor');

gl.vertexAttribPointer(
  //Atrib location
  positionAttribLocation,
  //number of elements in each atrib
  2,
  //type of elements
  gl.FLOAT,
  //is it normalized
  gl.FALSE,
  //size of an individual vertex
  5 * Float32Array.BYTES_PER_ELEMENT, //Const that represents 4 bytes
  //offset from the beginning of a single vertex to this atrib
  0
);
gl.vertexAttribPointer(
  //Atrib location
  colorAttribLocation,
  //number of elements in each atrib
  3,
  //type of elements
  gl.FLOAT,
  //is it normalized
  gl.FALSE,
  //size of an individual vertex
  5 * Float32Array.BYTES_PER_ELEMENT, //Const that represents 4 bytes
  2 * Float32Array.BYTES_PER_ELEMENT
);
gl.enableVertexAttribArray(positionAttribLocation);
gl.enableVertexAttribArray(colorAttribLocation);


//Render loop

gl.useProgram(program);
//draw in triangles over lines, points
//starting from 0 count 3 vertices
gl.drawArrays(gl.TRIANGLES, 0, 3);

};