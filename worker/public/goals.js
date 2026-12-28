(() => {
  const items = [
    ["goa","Goa trip",10000,"Trip"],
    ["emergency","Emergency fund",25000,"Emergency fund"],
    ["home","Dream home",200000,"Home"],
    ["education","Education fund",50000,"Education"],
    ["phone","New phone",35000,"New phone"]
  ].map(([id,name,target,label]) => ({id,name,target,label}));
  function read(params) {
    const name = (params.get("goal") || "").toLowerCase();
    const goal = items.find(g => g.id === params.get("world")) ||
      items.find(g => g.name.toLowerCase() === name) ||
      (name === "emergency buffer" ? items[1] : items[0]);
    const target = Number(params.get("target"));
    return {...goal, target: Number.isInteger(target) && target >= 500 && target <= 10000000 ? target : goal.target};
  }
  function art(id,ratio=0) {
    if (id !== "goa") return "/assets/worlds/world-" + id + (ratio >= .5 ? "-2" : "-1") + ".jpg";
    return "/assets/buddy/" + (ratio >= 1 ? "island-sailboat" : ratio >= .7 ? "island-hammock" : ratio >= .5 ? "island-hut" : "hero-goa") + ".jpg";
  }
  window.LekhaGoals = {items, read, art, money: n => "₹" + n.toLocaleString("en-IN")};
})();
