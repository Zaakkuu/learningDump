class WebGLApp {
    constructor() {
        this.canvas = document.getElementById('webgl-canvas');
        this.gl = this.canvas.getContext('webgl');
        this.program = null;
        this.vertexShaderSource = null;
        this.fragmentShaderSource = null;
        
        if (!this.gl) {
            alert('WebGL not supported');
            return;
        }
        
        this.loadShaders();
    }
    async loadShaders() {
        try {
            //CHANGE HERE - load shaders with fetch
            const [vertResponse, fragResponse] = await Promise.all([
                fetch('shader.vert'),
                fetch('shader.frag')
            ]);
            
            this.vertexShaderSource = await vertResponse.text();
            this.fragmentShaderSource = await fragResponse.text();
            
            this.init();
        } catch (error) {
            console.error('Failed to load shaders:', error);
        }
        
    }
        setupShaders() {
        const vertexShader = this.compileShader(this.vertexShaderSource, this.gl.VERTEX_SHADER);
        const fragmentShader = this.compileShader(this.fragmentShaderSource, this.gl.FRAGMENT_SHADER);
        
        this.program = this.createProgram(vertexShader, fragmentShader);
        this.gl.useProgram(this.program);
        
        //CHANGE HERE - get uniform locations
        this.timeUniformLocation = this.gl.getUniformLocation(this.program, 'u_time');
    }
    init() {
        this.setupCanvas();
        this.setupShaders();
        this.setupBuffers();
        this.render();
    }
    
    setupCanvas() {
        //CHANGE HERE - canvas setup
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }
    
    setupShaders() {
        const vertexShader = this.compileShader(vertexShaderSource, this.gl.VERTEX_SHADER);
        const fragmentShader = this.compileShader(fragmentShaderSource, this.gl.FRAGMENT_SHADER);
        
        this.program = this.createProgram(vertexShader, fragmentShader);
        this.gl.useProgram(this.program);
        
        //CHANGE HERE - get uniform locations
        this.timeUniformLocation = this.gl.getUniformLocation(this.program, 'u_time');
    }
    
    compileShader(source, type) {
        //shader compiling
        const shader = this.gl.createShader(type);
        this.gl.shaderSource(shader, source);
        this.gl.compileShader(shader);
        
        if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
            console.error('Shader error:', this.gl.getShaderInfoLog(shader));
            this.gl.deleteShader(shader);
            return null;
        }
        
        return shader;
    }
    
    createProgram(vertexShader, fragmentShader) {
        //shader linking
        const program = this.gl.createProgram();
        this.gl.attachShader(program, vertexShader);
        this.gl.attachShader(program, fragmentShader);
        this.gl.linkProgram(program);
        
        if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
            console.error('Program error:', this.gl.getProgramInfoLog(program));
            return null;
        }
        
        return program;
    }
    
    setupBuffers() {
        //CHANGE HERE - buffer setup
        const positionBuffer = this.gl.createBuffer();
        this.gl.bindBuffer(this.gl.ARRAY_BUFFER, positionBuffer);
        
        const positions = [
            -1.0, -1.0,
             1.0, -1.0,
            -1.0,  1.0,
             1.0,  1.0,
        ];
        
        this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array(positions), this.gl.STATIC_DRAW);
        
        const positionAttributeLocation = this.gl.getAttribLocation(this.program, 'a_position');
        this.gl.enableVertexAttribArray(positionAttributeLocation);
        this.gl.vertexAttribPointer(positionAttributeLocation, 2, this.gl.FLOAT, false, 0, 0);
    }
    
    render(time = 0) {
        //CHANGE HERE - render loop
        this.gl.clearColor(0.0, 0.0, 0.0, 1.0);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT);
        
        this.gl.uniform1f(this.timeUniformLocation, time * 0.001);
        
        this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4);
        
        requestAnimationFrame((t) => this.render(t));
    }
}
// Initialize app
window.addEventListener('load', () => {
    new WebGLApp();
});