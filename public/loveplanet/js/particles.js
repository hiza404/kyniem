import * as THREE from 'three';

function createCircleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
}

export class ParticleSystem {
    constructor(scene) {
        this.scene = scene;
        this.diskRotationSpeed = 0.0015;
        this.innerDiskRotationSpeed = 0.0022;
        this.textureRotationSpeed = 0.001;
        this.particleTexture = createCircleTexture();

        this.innerDisk = this._createRing(2600, 95, 165, 6, 0xffffff, 2.2);
        this.outerDisk = this._createRing(5500, 165, 340, 14, 0xd8c8ff, 2.0);
        this.starField = this._createStars(1500, 420, 1200);

        this.scene.add(this.innerDisk);
        this.scene.add(this.outerDisk);
        this.scene.add(this.starField);
    }

    _createRing(count, minR, maxR, thickness, colorHex, size) {
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const c = new THREE.Color(colorHex);

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = minR + Math.random() * (maxR - minR);
            const y = (Math.random() - 0.5) * thickness * (1 - (r - minR) / (maxR - minR + 1) * 0.4);
            positions[i * 3] = Math.cos(angle) * r;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = Math.sin(angle) * r;

            const shade = 0.7 + Math.random() * 0.3;
            colors[i * 3] = c.r * shade;
            colors[i * 3 + 1] = c.g * shade;
            colors[i * 3 + 2] = c.b * shade;
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.PointsMaterial({
            size,
            map: this.particleTexture,
            vertexColors: true,
            transparent: true,
            opacity: 0.85,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });

        return new THREE.Points(geo, mat);
    }

    _createStars(count, minR, maxR) {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = minR + Math.random() * (maxR - minR);
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.PointsMaterial({
            size: 2.0,
            map: this.particleTexture,
            color: 0xffffff,
            transparent: true,
            opacity: 0.75,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        return new THREE.Points(geo, mat);
    }

    updateColors(innerColor, diskColor, outerColor) {
        if (innerColor && this.innerDisk) {
            this._recolorPoints(this.innerDisk, innerColor);
        }
        if ((diskColor || outerColor) && this.outerDisk) {
            this._recolorPoints(this.outerDisk, diskColor || outerColor);
        }
    }

    _recolorPoints(points, hex) {
        const c = new THREE.Color(hex);
        const attr = points.geometry.getAttribute('color');
        if (!attr) return;
        for (let i = 0; i < attr.count; i++) {
            const shade = 0.7 + (i % 7) * 0.04;
            attr.setXYZ(i, Math.min(1, c.r * shade), Math.min(1, c.g * shade), Math.min(1, c.b * shade));
        }
        attr.needsUpdate = true;
    }

    updateDiskRotationSpeed(speed) {
        const s = Number(speed);
        if (!Number.isNaN(s)) this.diskRotationSpeed = s * 0.002;
    }

    updateInnerDiskRotationSpeed(speed) {
        const s = Number(speed);
        if (!Number.isNaN(s)) this.innerDiskRotationSpeed = s * 0.0025;
    }

    updateTextureRotationSpeed(speed) {
        const s = Number(speed);
        if (!Number.isNaN(s)) this.textureRotationSpeed = s * 0.0015;
    }

    animate() {
        if (this.innerDisk) this.innerDisk.rotation.y += this.innerDiskRotationSpeed;
        if (this.outerDisk) this.outerDisk.rotation.y += this.diskRotationSpeed;
        if (this.starField) this.starField.rotation.y += 0.0002;
    }
}
