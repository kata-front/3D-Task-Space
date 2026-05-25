import gsap from "gsap";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { Task } from "../state/store";
import StorageApi from "../storage/storageApi";;

class ThreeController {
  private tasks: Task[] = StorageApi.getTasks();
  private scene: THREE.Scene;
  private camera: THREE.Camera;
  private controls: OrbitControls | null = null;
  private renderer: THREE.WebGLRenderer;
  private planets: THREE.Mesh[] = [];
  private followPlanet: THREE.Mesh | null = null;
  private textures: THREE.Texture[] = [
    new THREE.TextureLoader().load("/public/textures/sun.jpg"),
    new THREE.TextureLoader().load("/public/textures/planet.jpg"),
    new THREE.TextureLoader().load("/public/textures/planet1.webp"),
    new THREE.TextureLoader().load("/public/textures/planet2.webp"),
    new THREE.TextureLoader().load("/public/textures/planet3.webp"),
  ];
  constructor() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );
    this.camera.position.z = 35;
    this.renderer = new THREE.WebGLRenderer();
  }

  createSolarSystem(tasks: Task[]) {
    // Lights
    const pointLight = new THREE.PointLight("white", 10000, 1000);
    pointLight.position.set(0, 0, 0);
    this.scene.add(pointLight);

    // Helper

    // const pointLightHelper = new THREE.PointLightHelper(pointLight, 20);
    // this.scene.add(pointLightHelper);

    const ambientLight = new THREE.AmbientLight("yellow", 0.5);
    this.scene.add(ambientLight);

    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(10, 32, 32),
      new THREE.MeshStandardMaterial({
        map: this.textures[0],
        emissive: new THREE.Color("yellow"),
        emissiveIntensity: 0.5,
      }),
    );

    for (const task of tasks) {
      this.createPlanet(task);
      this.createOrbit(task.orbit);
    }

    this.scene.add(sun);

    this.createRaycaster();
  }

  createPlanet(task: Task): void {
    const x = task.orbit;

    const orbit = new THREE.Object3D();

    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(Number(task.important) + 1, 32, 32),
      new THREE.MeshStandardMaterial({
        map: this.textures[
          Math.floor(Math.random() * (this.textures.length - 1)) + 1
        ],
      }),
    );
    planet.position.set(x, 0, 0);

    gsap.to(orbit.rotation, {
      y: Math.PI * 2,
      duration: 10,
      repeat: -1,
      ease: "linear",
    });

    orbit.add(planet);
    this.scene.add(orbit);

    this.planets.push(planet);
  }

  createOrbit(orbit: number): void {
    const radius = orbit;
    const segments = 128;
    const points: THREE.Vector3[] = [];

    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      points.push(new THREE.Vector3(x, 0, z));
    }

    const planetOrbit = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: "white" }),
    );

    this.scene.add(planetOrbit);
  }

  createRaycaster() {
    const raycaster = new THREE.Raycaster();

    window.addEventListener("click", (event) => {
      if (document.querySelector<HTMLElement>(".modal-container")!.classList.contains("active")) return

      const mouse = new THREE.Vector2();
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, this.camera);

      const intersects = raycaster.intersectObjects(this.planets);

      if (intersects.length > 0) {
        const activePlanet = intersects[0].object as THREE.Mesh;
        const activeTaskId = this.tasks[this.planets.indexOf(activePlanet)].id;

        this.controls!.enabled = false;

        console.log(activeTaskId);

        document.dispatchEvent(
          new CustomEvent("showTask", {
            detail: activeTaskId,
          }),
        );

        this.followPlanet = activePlanet;
      }
    });

    document.addEventListener("hideTask", () => {
      this.followPlanet = null;
      this.controls!.enabled = true;
    });
  }

  init() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    document.querySelector("#app")!.appendChild(this.renderer.domElement);

    // OrbitControls

    this.controls = new OrbitControls(this.camera, this.renderer!.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 20;
    this.controls.maxDistance = 1000;

    const animate = () => {
      requestAnimationFrame(animate);

      this.controls!.update();

      if (this.followPlanet) {
        const planetPosition = this.followPlanet.getWorldPosition(
          new THREE.Vector3(),
        );
        this.camera.position.lerp(
          new THREE.Vector3(
            planetPosition.x,
            planetPosition.y + 2,
            planetPosition.z + 10,
          ),
          0.5,
        );
        this.camera.lookAt(planetPosition);
      }
      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }
}

export default new ThreeController();
