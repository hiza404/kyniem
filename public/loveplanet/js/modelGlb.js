import * as THREE from 'three';

export class Heart {
    constructor(scene) {
        this.scene = scene;
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.bezierCurveTo(0, 3, -5, 15, -15, 15);
        shape.bezierCurveTo(-35, 15, -35, -10, -35, -10);
        shape.bezierCurveTo(-35, -25, -15, -42, 0, -52);
        shape.bezierCurveTo(15, -42, 35, -25, 35, -10);
        shape.bezierCurveTo(35, -10, 35, 15, 15, 15);
        shape.bezierCurveTo(5, 15, 0, 3, 0, 0);

        const geo = new THREE.ExtrudeGeometry(shape, {
            depth: 10,
            bevelEnabled: true,
            bevelSegments: 4,
            steps: 2,
            bevelSize: 3,
            bevelThickness: 3
        });
        geo.center();

        const mat = new THREE.MeshStandardMaterial({
            color: 0xff2e63,
            emissive: 0x550018,
            roughness: 0.25,
            metalness: 0.15
        });

        this.mesh = new THREE.Mesh(geo, mat);
        this.mesh.rotation.z = Math.PI;
        this.mesh.scale.set(1.6, 1.6, 1.6);
        this.mesh.position.set(0, 0, 0);
        this.mesh.visible = false;

        this.scene.add(this.mesh);
        window.heart3D = this.mesh;

        setTimeout(() => {
            document.dispatchEvent(new Event('heart3d_ready'));
        }, 50);
    }

    animate() {
        if (!this.mesh || !this.mesh.visible) return;
        const t = performance.now() * 0.0025;
        const scale = 1.6 + Math.sin(t) * 0.08;
        this.mesh.scale.set(scale, scale, scale);
        this.mesh.rotation.y += 0.01;
    }
}
