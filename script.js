class Node {
  constructor(value, x = 0, y = 0) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.x = x;
    this.y = y;
  }
}

let root = null;
const svg = document.getElementById("lines");
const treeDiv = document.getElementById("tree");
const levelGap = 80;
const horizGap = 60;


function insertNode() {
  const val = parseInt(document.getElementById("nodeValue").value);
  if (isNaN(val)) return alert("Enter a valid number!");
  root = insertRec(root, val, window.innerWidth / 2 - 30, 30);
  document.getElementById("nodeValue").value = "";
  renderTree();
}


function insertRec(node, val, x, y) {
  if (!node) return new Node(val, x, y);
  if (val < node.value)
    node.left = insertRec(node.left, val, x - horizGap * (5 - y / 100), y + levelGap);
  else if (val > node.value)
    node.right = insertRec(node.right, val, x + horizGap * (5 - y / 100), y + levelGap);
  return node;
}


function renderTree() {
  treeDiv.innerHTML = "";
  svg.innerHTML = "";
  drawNode(root);
}


function drawNode(node) {
  if (!node) return;
  const div = document.createElement("div");
  div.classList.add("node");
  div.style.left = node.x + "px";
  div.style.top = node.y + "px";
  div.textContent = node.value;
  treeDiv.appendChild(div);

  if (node.left) {
    drawLine(node.x, node.y, node.left.x, node.left.y);
    drawNode(node.left);
  }
  if (node.right) {
    drawLine(node.x, node.y, node.right.x, node.right.y);
    drawNode(node.right);
  }
}


function drawLine(x1, y1, x2, y2) {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", x1 + 27);
  line.setAttribute("y1", y1 + 27);
  line.setAttribute("x2", x2 + 27);
  line.setAttribute("y2", y2 + 27);
  line.setAttribute("stroke", "white");
  line.setAttribute("stroke-width", "2");
  svg.appendChild(line);
}


function preorder(node, res = []) {
  if (!node) return res;
  res.push(node.value);
  preorder(node.left, res);
  preorder(node.right, res);
  return res;
}
function inorder(node, res = []) {
  if (!node) return res;
  inorder(node.left, res);
  res.push(node.value);
  inorder(node.right, res);
  return res;
}
function postorder(node, res = []) {
  if (!node) return res;
  postorder(node.left, res);
  postorder(node.right, res);
  res.push(node.value);
  return res;
}


async function animateTraversal(type) {
  if (!root) return alert("Insert nodes first!");

  const allNodes = Array.from(document.querySelectorAll(".node"));
  allNodes.forEach(n => n.classList.remove("visiting"));

  const order =
    type === "preorder" ? preorder(root)
    : type === "inorder" ? inorder(root)
    : postorder(root);

  document.getElementById(type).textContent = order.join(" → ");

  for (let val of order) {
    const nodeDiv = allNodes.find(n => n.textContent == val);
    if (nodeDiv) {
      nodeDiv.classList.add("visiting");
      await new Promise(r => setTimeout(r, 600));
        }
  }
}


function resetTree() {
  root = null;
  treeDiv.innerHTML = "";
  svg.innerHTML = "";
  ["preorder", "inorder", "postorder"].forEach(id => {
    document.getElementById(id).textContent = "";
  });
}


function showAlgorithm(type) {
  const algoBox = document.getElementById("algoText");
  let text = "";

  if (type === "preorder") {
    text = `Preorder Traversal:
Root → Left → Right

function preorder(node):
  if node != null:
    visit(node)
    preorder(node.left)
    preorder(node.right)`;
  } 
  else if (type === "inorder") {
    text = `Inorder Traversal:
Left → Root → Right

function inorder(node):
  if node != null:
    inorder(node.left)
    visit(node)
    inorder(node.right)`;
  } 
  else if (type === "postorder") {
    text = `Postorder Traversal:
Left → Right → Root

function postorder(node):
  if node != null:
    postorder(node.left)
    postorder(node.right)
    visit(node)`;
  } 
  else {
    text = "No traversal selected";
  }

  algoBox.textContent = text;
}

const originalAnimateTraversal = animateTraversal;
animateTraversal = async function(type) {
  showAlgorithm(type);
  await originalAnimateTraversal(type);
};

