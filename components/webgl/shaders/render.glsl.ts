export const renderVertexShader = `
uniform sampler2D positions;
uniform float uPointSize;
varying vec3 vPos;

void main() {
  vec3 pos = texture2D(positions, position.xy).xyz;
  vPos = pos;
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = uPointSize * (1.0 / -mvPosition.z);
}
`;

export const renderFragmentShader = `
varying vec3 vPos;
void main() {
  // Circular particle
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r = dot(cxy, cxy);
  if (r > 1.0) {
    discard;
  }
  
  // Emerald green color with depth fading
  vec3 color = vec3(0.0, 1.0, 0.56); // #00FF8F
  float alpha = smoothstep(1.0, 0.0, r) * 0.8;
  
  gl_FragColor = vec4(color, alpha);
}
`;
