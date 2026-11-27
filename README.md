# ⌁ ANSELM GP

**A visceral, browser-native racing simulation. Engineered for speed. Calibrated for drift.**

![Anselm GP Telemetry](thumbnail.webp)

## ⚙️ System Overview
Welcome to the pilot seat of **Anselm GP**. This isn't a backend-connected platform; it's a self-contained, zero-latency kinetic sandbox. Built from the ground up by Anselm Wrenna, this project strips away the friction of logins and databases to deliver a pure, uninterrupted engagement with rigid-body physics.

Navigate the canyon strata, dial in your chassis, and push the torque curve to the absolute limit. 

## 📡 Core Subsystems
The simulation is driven by a modern WebGL stack, decoupling rendering from logic to maintain high-frequency frame rates:
*   **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber)** – Declarative scene-graph orchestration.
*   **[Cannon-es](https://github.com/pmndrs/cannon-es)** – High-fidelity vehicular dynamics and collision matrices.
*   **[Zustand](https://github.com/pmndrs/zustand)** – Atomic state dispatch for real-time telemetry.
*   **[Vite](https://vitejs.dev/)** – Instantaneous hot-module replacement and asset bundling.

## 🕹️ Pilot Telemetry (Controls)
Master the machine through the following input vectors:

| Directive | Input Vectors |
| :--- | :--- |
| **Throttle / Reverse** | `W` / `S` or `Arrow Up` / `Arrow Down` |
| **Yaw Control (Steer)** | `A` / `D` or `Arrow Left` / `Arrow Right` |
| **Lateral Slip (Drift)** | `Spacebar` |
| **Overdrive (Turbo)** | `Shift` |
| **Chassis Reset** | `R` |
| **Camera Trajectory** | `C` |
| **Aesthetic Realignment** | `P` |
| **Audio Killswitch** | `U` |

## 🗂️ Architecture Topology
```text
/root
 ├─ /assets    :: Raw geometry, particle sprites, and auditory impulses
 ├─ /effects   :: Kinetic signatures (tire smoke, dust plumes, skid vectors)
 ├─ /models    :: GLTF chassis rigs, terrain topography, and environmental meshes
 ├─ /src/ui    :: Heads-up displays (HUD), start sequences, and post-run analytics
 └─ /utils     :: Physics constants, collision handlers, and global state engines

🛠️ Local Ignition Sequence
Deploy the simulation to your local machine:

Clone the repository matrix:

bash
git clone https://github.com/anselm1234-eng/anselm-gp.git
Enter the directory:

bash
cd anselm-gp
Initialize dependencies:

bash
npm install
Boot the local server:

bash
npm run dev
Access the telemetry at http://localhost:3000.

👤 Architect & Origin
Lead Developer: Anselm Wrenna (@anselm1234-eng)

Base Protocol: Derived from the open-source PMNDRS racing architecture.

Distributed under: MIT License. Fork it. Modify it. Rebuild it.

"Physics is the only reality. Everything else is just rendering."