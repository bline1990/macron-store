// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        macronPulse: {
          "0%, 100%": { transform: "scaleX(0.55)", opacity: "0.35" },
          "50%": { transform: "scaleX(1)", opacity: "1" },
        },
      },
      animation: {
        macronPulse: "macronPulse 1.1s ease-in-out infinite",
      },
    },
  },
};
