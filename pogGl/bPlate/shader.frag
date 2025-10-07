precision highp float;

uniform float u_time;

void main() {
    //CHANGE HERE - fragment shader code
    gl_FragColor = vec4(0.5 + 0.5 * sin(u_time), 0.0, 0.5 + 0.5 * cos(u_time), 1.0);
}