
window.PHYSICS_PRACTICALS = [
  {id:"1", title:"Usage of the vernier callipers", category:"measurement"},
  {id:"2", title:"Usage of the micrometer screwgauge", category:"measurement"},
  {id:"3", title:"Usage of the spherometer", category:"measurement"},
  {id:"4", title:"Usage of the travelling microscope", category:"measurement"},
  {id:"5", title:"Verification of the law of parallelogram of forces and using it to determine the mass of a body", category:"mechanics"},
  {id:"6", title:"Determination of the mass of a body using the principle of moments", category:"mechanics"},
  {id:"7", title:"Determination of the relative density of a liquid using the U tube", category:"mechanics"},
  {id:"8", title:"Determination of the relative density of a liquid using Hare's apparatus", category:"mechanics"},
  {id:"9", title:"Determination of the density of a liquid using a weighted test tube", category:"mechanics"},
  {id:"10", title:"Determination of the acceleration due to gravity using the simple pendulum", category:"waves"},
  {id:"11", title:"Verification of the relationship between mass and period of a helix spring", category:"waves"},
  {id:"12", title:"Determination of the frequency of a tuning fork using the sonometer", category:"waves"},
  {id:"13", title:"Relationship between frequency and vibrating length using the sonometer", category:"waves"},
  {id:"14", title:"Velocity of sound using a closed resonance tube and a tuning fork", category:"waves"},
  {id:"15", title:"Velocity of sound using a closed resonance tube and a set of tuning forks", category:"waves"},
  {id:"16", title:"Refractive index of glass using a travelling microscope", category:"waves"},
  {id:"17", title:"Angle of minimum deviation of a prism", category:"waves"},
  {id:"18", title:"Refractive index of a prism by the critical angle method", category:"waves"},
  {id:"19", title:"Adjustment of a spectrometer and determination of prism angle", category:"waves"},
  {id:"20", title:"Minimum deviation and refractive index using a spectrometer", category:"waves"},
  {id:"21.1", title:"Focal length of a convex lens by the no-parallax method", category:"waves"},
  {id:"21.2", title:"Focal length of a concave lens by the no-parallax method", category:"waves"},
  {id:"22", title:"Determination of atmospheric pressure using a quill tube", category:"thermal"},
  {id:"23", title:"Relationship between volume and temperature of a gas at constant pressure", category:"thermal"},
  {id:"24", title:"Relationship between pressure and absolute temperature of a gas at constant volume", category:"thermal"},
  {id:"25", title:"Specific heat capacity of a solid by the method of mixtures", category:"thermal"},
  {id:"26", title:"Specific heat capacity of a liquid by the method of cooling", category:"thermal"},
  {id:"27", title:"Specific latent heat of fusion of ice", category:"thermal"},
  {id:"28", title:"Specific latent heat of vaporization of water", category:"thermal"},
  {id:"29", title:"Relative humidity using a polished calorimeter", category:"thermal"},
  {id:"30", title:"Thermal conductivity of a metal by Searle's method", category:"thermal"},
  {id:"31", title:"Internal resistance and EMF of a dry cell", category:"electricity"},
  {id:"32", title:"Temperature coefficient of resistance using the metre bridge", category:"electricity"},
  {id:"33", title:"Comparison of EMFs using a potentiometer", category:"electricity"},
  {id:"34", title:"Internal resistance of a cell using a potentiometer", category:"electricity"},
  {id:"35", title:"I-V curve of a forward biased semiconductor diode", category:"electricity"},
  {id:"36", title:"Transfer characteristics of a transistor in common emitter configuration", category:"electricity"},
  {id:"37", title:"Truth tables of fundamental logic gates", category:"electricity"},
  {id:"38", title:"Young's modulus of a metal wire", category:"matter"},
  {id:"39", title:"Coefficient of viscosity by capillary flow method", category:"matter"},
  {id:"40", title:"Surface tension of water using a microscope slide", category:"matter"},
  {id:"41", title:"Surface tension of water by capillary rise method", category:"matter"},
  {id:"42", title:"Surface tension of a liquid by Jaeger's method", category:"matter"}
];

window.getPhysicsPractical = function(id) {
  return window.PHYSICS_PRACTICALS.find(
    practical => practical.id === String(id)
  ) || null;
};
