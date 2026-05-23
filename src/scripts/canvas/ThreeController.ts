import gsap from 'gsap';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { task } from '../state/store';

class ThreeController {
    private scene: THREE.Scene
    private camera: THREE.Camera
    private controls: OrbitControls | null = null
    private renderer: THREE.WebGLRenderer
    private state: task[] | undefined
    constructor() {
        this.scene = new THREE.Scene()
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
        this.camera.position.z = 35
        this.renderer = new THREE.WebGLRenderer()
    }


    createSolarSystem(tasks: task[]) {
        
        this.state = tasks
        this.state = [{
            orbit: 17,
            name: 'Mercury',
            important: '1',
            createdAt: 0,
            deadline: 1,
            description: '',
            done: true,
            id: 0
        }, {
            orbit: 30,
            name: 'Venus',
            important: '1',
            createdAt: 0,
            deadline: 1234567894564536,
            description: '',
            done: false,
            id: 0
        }]

        // Lights
        const pointLight = new THREE.PointLight('white', 1000, 100)
        pointLight.position.set(0, 0, 0)
        this.scene.add(pointLight)

        const ambientLight = new THREE.AmbientLight('yellow', 0.5)
        this.scene.add(ambientLight)

        const sun = new THREE.Mesh(
            new THREE.SphereGeometry(10, 32, 32),
            new THREE.MeshBasicMaterial({ color: 'yellow' })
        )

        for (const task of this.state) {
            this.createPlanet(task)
        }

        this.scene.add(sun)
    }

    createPlanet(task: task): void {
        const x = task.orbit

        const orbit = new THREE.Object3D()

            const planet = new THREE.Mesh(
                new THREE.SphereGeometry(Math.random() * 5, 32, 32),
                new THREE.MeshStandardMaterial({ color: task.done ? 'green' : 'red' })
            )
            planet.position.set(
                x,
                0,
                0
            )

            gsap.to(orbit.rotation, {
                y: Math.PI * 2,
                duration: task.deadline - task.createdAt < 60 * 3600 * 24
                    ? task.deadline - task.createdAt : x / 10,
                repeat: -1,
                ease: 'linear'
            })

            orbit.add(planet)
            this.scene.add(orbit)
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight)
        document.querySelector('#app')!.appendChild(this.renderer.domElement)

        this.createSolarSystem([])

        // OrbitControls

        this.controls = new OrbitControls(this.camera, this.renderer!.domElement)
        this.controls.enableDamping = true
        this.controls.dampingFactor = 0.05
        this.controls.minDistance = 20
        this.controls.maxDistance = 1000

        const animate = () => {
            requestAnimationFrame(animate)

            this.controls!.update()

            this.renderer.render(this.scene, this.camera)
        }

        animate()
    }
}

export default new ThreeController()