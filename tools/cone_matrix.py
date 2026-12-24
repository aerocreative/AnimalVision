"""Works out the colour numbers in app.js (the `eye` rows).

For each animal it fits: linear camera RGB -> how strongly each cone responds,
using 24 real measured surface colours (the ColorChecker chart) in daylight (D65).
Cone curves come from peak wavelengths with the Govardovskii et al. 2000 template.
Each row adds up to 1, so white stays white.

Run: pip install colour-science==0.4.6 && python tools/cone_matrix.py
"""
import colour
import numpy as np

WL = np.arange(390, 731, 5)
SHAPE = colour.SpectralShape(390, 730, 5)

# Cone peaks in nm (long, short). Sources are in README.md.
ANIMALS = {
    "bee": (544, 436),   # green and blue cells; the ultraviolet cell (344) is out of a camera's reach
    "bear": (553, 441),  # polar bear values, the closest bear with published peaks
    "deer": (537, 455),  # white-tailed deer values
    "snake": (554, 482),  # common garter snake values; its ultraviolet cell (360) is out of reach too
}


def cone(peak):
    """Govardovskii 2000, visual pigment A1, alpha and beta bands."""
    x = peak / WL
    a = 0.8795 + 0.0459 * np.exp(-((peak - 300) ** 2) / 11940)
    alpha = 1 / (np.exp(69.7 * (a - x)) + np.exp(28 * (0.922 - x)) + np.exp(-14.9 * (1.104 - x)) + 0.674)
    b_peak, b_width = 189 + 0.315 * peak, -40.5 + 0.195 * peak
    return alpha + 0.26 * np.exp(-(((WL - b_peak) / b_width) ** 2))


cmfs = colour.MSDS_CMFS["CIE 1931 2 Degree Standard Observer"].copy().align(SHAPE)
d65 = colour.SDS_ILLUMINANTS["D65"].copy().align(SHAPE)
chart = [s.copy().align(SHAPE) for s in colour.SDS_COLOURCHECKERS["ColorChecker N Ohta"].values()]

refl = np.array([s.values for s in chart])
xyz = refl @ (cmfs.values * d65.values[:, None])
xyz /= (cmfs.values[:, 1] * d65.values).sum()
rgb = xyz @ colour.RGB_COLOURSPACES["sRGB"].matrix_XYZ_to_RGB.T


def row(peak):
    light = cone(peak) * d65.values * WL  # * WL: cones count photons
    catch = refl @ light / light.sum()
    # Least squares with r + g + b = 1
    m, *_ = np.linalg.lstsq(rgb[:, :2] - rgb[:, 2:], catch - rgb[:, 2], rcond=None)
    if m[0] < 0:  # a cell can't answer less than nothing to red, so leave red out
        g = rgb[:, 1] - rgb[:, 2]
        m = np.array([0, g @ (catch - rgb[:, 2]) / (g @ g)])
    m = np.append(m, 1 - m.sum())
    return m, np.abs(rgb @ m - catch).max()


def srgb(v):
    v = np.clip(v, 0, 1)
    return np.round(255 * np.where(v <= 0.0031308, 12.92 * v, 1.055 * v ** (1 / 2.4) - 0.055)).astype(int)


if __name__ == "__main__":
    tests = {"blaze orange": (255, 103, 0), "red": (200, 30, 30), "leaf": (70, 110, 40), "sky": (110, 160, 220)}
    for name, (long, short) in ANIMALS.items():
        (l, el), (s, es) = row(long), row(short)
        print(f"{name:5} long {np.round(l, 3)} short {np.round(s, 3)}  worst chart error {max(el, es):.3f}")
        for t, c in tests.items():
            lin = (np.array(c) / 255) ** 2.2
            print(f"      {t:13}{c} -> {tuple(int(v) for v in srgb(np.array([l @ lin, l @ lin, s @ lin])))}")
