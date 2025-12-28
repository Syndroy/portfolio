import { useGLTF } from "@react-three/drei";
import { Mesh } from "three";

export function Laptop(props: React.JSX.IntrinsicElements['group']) {
  const { nodes, materials } = useGLTF("/models/gaming_laptop.glb") as any;
  return (
    <group {...props} dispose={null}>
      <group position={[-1.199, 0.096, 0]} rotation={[0, 0, -1.38]}>
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_4 as Mesh).geometry}
          material={materials["Material.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_5 as Mesh).geometry}
          material={materials["Material.002"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_6 as Mesh).geometry}
          material={materials["Material.003"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_7 as Mesh).geometry}
          material={materials["Material.004"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_8 as Mesh).geometry}
          material={materials["Material.005"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_9 as Mesh).geometry}
          material={materials["Material.006"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_10 as Mesh).geometry}
          material={materials["Material.007"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Object_11 as Mesh).geometry}
          material={materials["Material.013"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_13.geometry}
        material={materials.Material}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_14.geometry}
        material={materials["Material.009"]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_15.geometry}
        material={materials["Material.009"]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_16.geometry}
        material={materials["Material.010"]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_17.geometry}
        material={materials["Material.008"]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_18.geometry}
        material={materials["Material.011"]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_19.geometry}
        material={materials["Material.012"]}
      />
    </group>
  );
}

useGLTF.preload("/models/gaming_laptop.glb");
