---
title: "X-Rays, Attenuation & Tomography"
description: "Lecture notes on X-ray attenuation, the Radon transform, sinograms, inverse problems and CT reconstruction"
publishedAt: 2026-12-04
---

# X-Rays & Attenuation

X-rays are electromagnetic waves, just like visible light, but with a much **shorter wavelength** and **high photon energy**.

Unlike visible light, X-rays can **penetrate many materials**.

## Attenuation

Attenuation is the reduction in X-ray intensity as it travels through a material.

```text
I = I₀ · e^(−μd)
```

- `I` — transmitted intensity
- `I₀` — initial intensity
- `μ` — attenuation coefficient
- `d` — material thickness

This is the **Beer–Lambert law**. The thicker the material, the lower the transmitted intensity.

---

# Normal X-ray vs 3D Reconstruction

Consider 3 objects behind each other. In a normal X-ray image, their structures **overlap**.

It is difficult to determine:

1. Depth of each object
2. Exact shape
3. Internal structure

**That is the problem tomography solves.**

> **Tomography** is a technique for reconstructing the internal structure of an object using measurements from multiple angles.

---

# Projections

Instead of taking one X-ray, we acquire **hundreds of projections** from different angles.

Setup: X-rays → object → detector.

- Each detector element measures the **transmitted intensity along a particular ray**.
- **Important point:** a projection contains *accumulated* information along the ray, but **not the exact location** of each material.

### Example (3×3 grid)

```text
1  2  1
0  3  2
1  1  0
-------
2  6  3    ← column sums (projection)
```

The same object produces a different projection from a different angle.

### Projection formulas

```text
I = I₀ · e^(−μd)

I = I₀ · e^(−∫ μ(x,y) dl)

P = ∫ μ(x,y) dl          (line integral)

P = −ln(I / I₀)
```

---

# Radon Transform

The Radon transform is a mathematical operation that converts an image into a collection of **line integrals** measured at different angles. A collection of projections is called a **sinogram**.

### Example

```text
Image:
 1  2  3
 4  5  6
 7  8  9

 0°  (column sums): 12  15  18
45°  (diagonal sums): 1  6  15  14  9
90°  (row sums):    6  15  24
```

- **Radon transform:** image → projections (sinogram)
- **Inverse Radon transform:** projections → image

## Forward vs Inverse Problem

- Predicting the shadow of a known object is the **forward problem**.
- Determining the shape of an unknown object is the **inverse problem**.

```text
y = Ax + ε
```

Solving the inverse problem using optimisation:

```text
x̂ = argmin ‖Ax − y‖₂²
```

Training a neural network?

---

# Regularization

We use **regularization** to stabilize the solution using prior knowledge.

```text
y = A(x) + ε        y = sinogram
```

Note: `Aᵀ ≠ A⁻¹`

### Loss function and gradient

```text
L(x)  = ½ ‖Ax − y‖²

∇L(x) = Aᵀ (Ax − y)
```

Steps in one gradient evaluation:

1. Image `x`
2. Forward projection `Ax`
3. Calculate measurement error `Ax − y`
4. Back-project the error with `Aᵀ`

---

# Back Projection

Back projection is **not** the exact inverse of the Radon transform.

```text
x = Aᵀy      Back projection
x = A⁻¹y     Inverse
```

Back projection does **not** recover the original values, whereas the inverse operation does.

```text
f(x,y)  (attenuation)  →  Sinogram
```

```text
FBP = Filtering + Back projection
```

---

# Beam Geometries

- **Parallel beam** — rays are parallel to each other, hitting a line detector.
- **Fan beam** — rays diverge from a point source toward a line detector.
- **Cone beam** — rays diverge from a point source toward a 2D detector.
- **Synchrotron parallel beam** — parallel-beam geometry from a synchrotron source.

### Rotation angle

The source and detector remain stationary while the object rotates. If the rotation axis is incorrectly estimated, the detector is slightly misaligned → **geometric calibration** is needed.

---

# Pixels, Voxels & Resolution

- A **pixel** is the smallest sampled element in a 2D image (0 = black, 128 = gray, 255 = white).
- A **voxel** is the 3D equivalent.

A **slice** is a two-dimensional cross-section of a 3D object — like a loaf of bread, where each piece represents a 2D slice.

**Resolution** determines how finely we can represent an object digitally.

```text
8×8 = 64 pixels   <   64×64 = 4096 pixels
```

---

# Computational Cost

Tomography is computationally expensive.

| Precision | Memory (as noted) |
| --- | --- |
| float32 | 4 GB |
| float64 | 8 GB |

(For reference: 512³ voxels ≈ 0.5 GB in float32; the 4 GB / 8 GB figures correspond to about 1024³.)

It requires **GPU acceleration**, **parallel computing** and **HPC**.

### Validation

Test reconstruction using **phantoms** against a known ground truth.