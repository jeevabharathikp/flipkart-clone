if(!window.THREE){
    throw new Error(
        "Threee is no loaded. Ensure three.min.js is included before check it"
    );
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 50, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial( { color: "yellow" } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

camera.position.z = 10;

function animate( time ) {
    cube.rotation.x = time / 2000;
cube.rotation.y = time / 1000;
  renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );