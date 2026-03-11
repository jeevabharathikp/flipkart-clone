if(!window.THREE){
    throw new Error(
        "Threee is no loaded. Ensure three.min.js is included before check it"
    );
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const ambientLight=new THREE.AmbientLight(0x404040,2);
scene.add(ambientLight);

const directionalLight=new THREE.DirectionalLight(0xffffff,1);
directionalLight.position.set(5,5,5).normalize();
scene.add(directionalLight);



const geometry = new THREE.SphereGeometry(3,32,32);
const material = new THREE.MeshBasicMaterial( { 
    color: 0x00ff00, 
    wireframe: true
} );
const sphere = new THREE.Mesh(geometry, material );
scene.add( sphere);

camera.position.z = 8;

window.addEventListener('resize',()=>{
    const width=window.innerWidth;
    const height=window.innerHeight;
    renderer.setSize(width,height);
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
});

function animate() {
    requestAnimationFrame(animate);
    sphere.rotation.x+=0.005;
    sphere.rotation.y+=0.01;
  renderer.render( scene, camera );
}

animate();