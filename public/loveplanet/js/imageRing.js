import * as THREE from 'three';

function createPlaceholderTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 160, 160);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 144, 144);
    ctx.fillStyle = '#9ca3af';
    ctx.beginPath();
    ctx.arc(54, 58, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(26, 128);
    ctx.lineTo(68, 80);
    ctx.lineTo(96, 108);
    ctx.lineTo(114, 90);
    ctx.lineTo(136, 128);
    ctx.closePath();
    ctx.fill();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

export class FlowerRingSystem {
    constructor(scene) {
        this.scene = scene;
        this.group = new THREE.Group();
        this.scene.add(this.group);

        this.meshes = [];
        this.flowerTextures = [];
        this.lastFilesHash = '';
        this.rotationSpeed = 0.0015;
        this.isFlying = false;
        this.isPaused = false;
        this.flyingConfig = { floatSpeed: 1 };
        this.placeholderTexture = createPlaceholderTexture();
        this.loader = new THREE.TextureLoader();
        this.loader.setCrossOrigin('anonymous');

        this._buildCards(140);
    }

    _buildCards(count) {
        const geo = new THREE.PlaneGeometry(14, 14);
        for (let i = 0; i < count; i++) {
            const mat = new THREE.MeshBasicMaterial({
                map: this.placeholderTexture,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.95
            });
            const mesh = new THREE.Mesh(geo, mat);
            const angle = Math.random() * Math.PI * 2;
            const radius = 140 + Math.random() * 190;
            const y = (Math.random() - 0.5) * 16;

            mesh.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
            mesh.userData = {
                angle,
                radius,
                baseY: y,
                phase: Math.random() * Math.PI * 2,
                flyOffset: new THREE.Vector3(
                    (Math.random() - 0.5) * 180,
                    (Math.random() - 0.5) * 140,
                    (Math.random() - 0.5) * 180
                )
            };
            this.group.add(mesh);
            this.meshes.push(mesh);
        }
    }

    preloadTextures(urls = []) {
        if (!Array.isArray(urls) || urls.length === 0) {
            return Promise.resolve([]);
        }
        const promises = urls.map((url) => new Promise((resolve) => {
            this.loader.load(
                url,
                (tex) => {
                    tex.colorSpace = THREE.SRGBColorSpace;
                    resolve(tex);
                },
                undefined,
                () => resolve(this.placeholderTexture)
            );
        }));
        return Promise.all(promises).then((textures) => {
            this.flowerTextures = textures.filter(Boolean);
            return this.flowerTextures;
        });
    }

    randomizeFlowerTextures() {
        const pool = this.flowerTextures.length ? this.flowerTextures : [this.placeholderTexture];
        this.meshes.forEach((mesh, idx) => {
            mesh.material.map = pool[idx % pool.length];
            mesh.material.needsUpdate = true;
        });
    }

    randomizeFlowerTexturesWithCache() {
        this.randomizeFlowerTextures();
    }

    updateTextureByDataURL(dataUrl) {
        if (!dataUrl) return;
        this.updateTexturesByDataURLs([dataUrl]);
    }

    updateTexturesByDataURLs(dataUrls = []) {
        if (!dataUrls.length) return;
        this.preloadTextures(dataUrls).then(() => {
            this.randomizeFlowerTextures();
        });
    }

    updateRotationSpeed(speed) {
        const s = Number(speed);
        if (!Number.isNaN(s)) {
            this.rotationSpeed = s * 0.0015;
        }
    }

    triggerFlying() {
        this.isFlying = !this.isFlying;
        this.isPaused = false;
    }

    toggleFlyingPause() {
        this.isPaused = !this.isPaused;
    }

    animate() {
        if (this.isPaused) return;
        this.group.rotation.y += this.rotationSpeed;
        const t = performance.now() * 0.001 * (this.flyingConfig.floatSpeed || 1);
        const cam = window.cameraController?.camera;

        for (const mesh of this.meshes) {
            const d = mesh.userData;
            if (this.isFlying) {
                mesh.position.y = d.baseY + Math.sin(t + d.phase) * 28;
            } else {
                mesh.position.y = d.baseY + Math.sin(t * 0.8 + d.phase) * 2.5;
            }
            if (cam) {
                mesh.lookAt(cam.position);
            }
        }
    }
}
