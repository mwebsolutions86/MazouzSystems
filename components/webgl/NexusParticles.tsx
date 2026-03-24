import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFBO } from '@react-three/drei';
import { simulationVertexShader, simulationFragmentShader } from './shaders/simulation.glsl';
import { renderVertexShader, renderFragmentShader } from './shaders/render.glsl';

const SIZE = 1024; // 1024x1024 = 1,048,576 particles

export function NexusParticles() {
  const { gl, viewport, camera } = useThree();
  
  // Ping-pong buffers for GPGPU
  const renderTarget1 = useFBO(SIZE, SIZE, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.FloatType,
  });
  
  const renderTarget2 = useFBO(SIZE, SIZE, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.FloatType,
  });

  const target1 = useRef(renderTarget1);
  const target2 = useRef(renderTarget2);

  // Initialize particle positions
  const initialPositions = useMemo(() => {
    const data = new Float32Array(SIZE * SIZE * 4);
    for (let i = 0; i < SIZE * SIZE; i++) {
      const stride = i * 4;
      // Sphere distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 3.0 + (Math.random() - 0.5) * 0.5;
      
      data[stride] = r * Math.sin(phi) * Math.cos(theta);
      data[stride + 1] = r * Math.sin(phi) * Math.sin(theta);
      data[stride + 2] = r * Math.cos(phi);
      data[stride + 3] = 1.0;
    }
    const texture = new THREE.DataTexture(data, SIZE, SIZE, THREE.RGBAFormat, THREE.FloatType);
    texture.needsUpdate = true;
    return texture;
  }, []);

  // Simulation Material
  const simulationMaterial = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: simulationVertexShader,
    fragmentShader: simulationFragmentShader,
    uniforms: {
      positions: { value: initialPositions },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3() },
      uMouseVelocity: { value: new THREE.Vector3() },
    }
  }), [initialPositions]);

  // Render Material
  const renderMaterial = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: renderVertexShader,
    fragmentShader: renderFragmentShader,
    uniforms: {
      positions: { value: null },
      uPointSize: { value: 4.0 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  // Geometry for rendering particles
  const particlesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(SIZE * SIZE * 3);
    const reference = new Float32Array(SIZE * SIZE * 2);
    
    for (let i = 0; i < SIZE * SIZE; i++) {
      const x = (i % SIZE) / SIZE;
      const y = Math.floor(i / SIZE) / SIZE;
      reference[i * 2] = x;
      reference[i * 2 + 1] = y;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('reference', new THREE.BufferAttribute(reference, 2));
    return geometry;
  }, []);

  // Fullscreen quad for simulation
  const scene = useMemo(() => new THREE.Scene(), []);
  const camera2D = useMemo(() => new THREE.OrthographicCamera(-1, 1, 1, -1, 1 / Math.pow(2, 53), 1), []);
  
  useMemo(() => {
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, simulationMaterial);
    scene.add(mesh);
  }, [simulationMaterial, scene]);

  // Mouse interaction state
  const mouse = useRef(new THREE.Vector3());
  const mouseVelocity = useRef(new THREE.Vector3());
  const lastMouse = useRef(new THREE.Vector3());

  useFrame((state) => {
    // Update mouse and velocity
    const x = (state.pointer.x * viewport.width) / 2;
    const y = (state.pointer.y * viewport.height) / 2;
    
    mouse.current.set(x, y, 0);
    mouseVelocity.current.subVectors(mouse.current, lastMouse.current);
    lastMouse.current.copy(mouse.current);

    // Update simulation uniforms
    simulationMaterial.uniforms.uTime.value = state.clock.elapsedTime;
    simulationMaterial.uniforms.uMouse.value.copy(mouse.current);
    simulationMaterial.uniforms.uMouseVelocity.value.copy(mouseVelocity.current);
    simulationMaterial.uniforms.positions.value = target1.current.texture;

    // Render simulation to target2
    gl.setRenderTarget(target2.current);
    gl.clear();
    gl.render(scene, camera2D);
    gl.setRenderTarget(null);

    // Swap targets
    const temp = target1.current;
    target1.current = target2.current;
    target2.current = temp;

    // Update render material
    renderMaterial.uniforms.positions.value = target2.current.texture;
  });

  return (
    <points geometry={particlesGeometry} material={renderMaterial} />
  );
}
