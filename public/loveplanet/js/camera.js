import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class CameraController {
    constructor(camera, renderer) {
        this.camera = camera;
        this.renderer = renderer;
        this.camera.position.set(0, 80, 360);
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.minDistance = 80;
        this.controls.maxDistance = 950;
        this.controls.autoRotate = false;
        this.controls.target.set(0, 0, 0);
        this.controls.update();
    }

    handleResize() {
        if (!this.camera || !this.renderer) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    triggerAnimation() {
        if (window.gsap) {
            window.gsap.to(this.camera.position, {
                x: 0,
                y: 95,
                z: 320,
                duration: 1.8,
                ease: 'power2.out',
                onUpdate: () => this.controls.update()
            });
        } else {
            this.camera.position.set(0, 95, 320);
            this.controls.update();
        }
    }

    update() {
        if (this.controls) {
            this.controls.update();
        }
    }
}
