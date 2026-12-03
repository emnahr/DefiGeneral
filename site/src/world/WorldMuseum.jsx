import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import { getRepresentativeYear } from '../data/worldTerritories';
import { WORLD_DESTINATIONS, resolveWorldCollision } from '../data/worldDestinations';
import { getSectionById } from '../data/museumSections';
import './WorldMuseum.css';

function RoadAndEnvironment({ selectedYear, onSelectYear, onSelectSection, onEnterBuilding, onOpenCompanion, copy }) {
  const [activeHover, setActiveHover] = useState(null);
  const showTerritory = (startYear, endYear) =>
    selectedYear >= startYear - 2 && selectedYear <= endYear + 2;

  function interact(kind, title, description) {
    setActiveHover({ kind, title, description });
  }

  return (
    <>
      <color attach="background" args={['#9aa5a4']} />
      <fog attach="fog" args={['#9aa5a4', 18, 48]} />
      <hemisphereLight intensity={1.15} color="#dce9df" groundColor="#5d6258" />
      <directionalLight
        castShadow
        position={[8, 14, 6]}
        intensity={2}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <mesh receiveShadow position={[0, -0.05, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 42]} />
        <meshStandardMaterial color="#454a47" roughness={0.92} />
      </mesh>
      <mesh receiveShadow position={[0, -0.055, -48]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 34]} />
        <meshStandardMaterial color="#484e4c" roughness={0.92} />
      </mesh>
      <mesh receiveShadow position={[0, -0.06, -76]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 56]} />
        <meshStandardMaterial color="#66736d" roughness={0.88} />
      </mesh>
      <mesh receiveShadow position={[0, -0.065, -104]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 24]} />
        <meshStandardMaterial color="#73818b" roughness={0.72} />
      </mesh>
      <mesh receiveShadow position={[-6.8, 0.02, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 42]} />
        <meshStandardMaterial color="#77796f" roughness={0.96} />
      </mesh>
      <mesh receiveShadow position={[6.8, 0.02, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 42]} />
        <meshStandardMaterial color="#77796f" roughness={0.96} />
      </mesh>

      {[-19, -13, -7, -1, 5].map((z) => (
        <mesh key={z} position={[0, 0.015, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.12, 3]} />
          <meshBasicMaterial color="#d9d2a3" />
        </mesh>
      ))}

      {showTerritory(2006, 2009) && (
        <>
          <Building2006 onSelectYear={onSelectYear} interact={interact} copy={copy} />
          <EarlyTechnology interact={interact} copy={copy} />
          <TransitionMarkers interact={interact} copy={copy} />
          <MuseumCompanion onOpen={onOpenCompanion} copy={copy} />
        </>
      )}
      {showTerritory(2010, 2014) && (
        <Building2010
          interact={interact}
          onEnterBuilding={onEnterBuilding}
          copy={copy}
        />
      )}
      {showTerritory(2015, 2019) && (
        <DigitalMetropolis interact={interact} copy={copy} />
      )}
      {showTerritory(2020, 2022) && (
        <InterruptedWorld interact={interact} copy={copy} />
      )}
      {showTerritory(2023, 2026) && (
        <TransitionCity interact={interact} copy={copy} />
      )}
      {showTerritory(2027, 2035) && (
        <PossibleFuture interact={interact} copy={copy} />
      )}
      {showTerritory(2036, 2046) && (
        <UnknownHorizon interact={interact} copy={copy} />
      )}
      <WorldDestinations onSelectSection={onSelectSection} copy={copy} />

      {activeHover && (
        <group position={[0, 0.1, -32]}>
          <Text
            fontSize={0.36}
            color="#f4edda"
            anchorX="center"
            anchorY="middle"
          >
            {activeHover.title}
          </Text>
        </group>
      )}
    </>
  );
}

function Building2006({ onSelectYear, interact, copy }) {
  return (
    <group position={[-4.4, 0, 0]}>
      <mesh castShadow receiveShadow position={[0, 2.3, 0]}>
        <boxGeometry args={[4.8, 4.6, 5.2]} />
        <meshStandardMaterial color="#b7aa91" roughness={0.86} />
      </mesh>
      {[-1.5, 0, 1.5].map((x) => (
        <group key={x} position={[x, 2.5, 2.61]}>
          <mesh>
            <planeGeometry args={[0.72, 1.1]} />
            <meshStandardMaterial color="#40545a" metalness={0.15} roughness={0.35} />
          </mesh>
        </group>
      ))}
      <mesh
        castShadow
        position={[0, 1.15, 2.62]}
        onClick={(event) => {
          event.stopPropagation();
          onSelectYear(2007);
          interact('building', copy.world.enterCafe, copy.world.cafeDescription);
        }}
      >
        <boxGeometry args={[1.45, 2.3, 0.16]} />
        <meshStandardMaterial color="#30484b" roughness={0.48} />
      </mesh>
      <Text
        position={[0, 3.65, 2.68]}
        fontSize={0.42}
        color="#203a35"
        anchorX="center"
        anchorY="middle"
      >
        NET CAFE
      </Text>
      <Text
        position={[0, 3.15, 2.68]}
        fontSize={0.22}
        color="#efe1bc"
        anchorX="center"
      >
        2006
      </Text>
    </group>
  );
}

function Building2010({ interact, onEnterBuilding, copy }) {
  return (
    <group position={[4.2, 0, -12]}>
      <mesh castShadow receiveShadow position={[0, 3.2, 0]}>
        <boxGeometry args={[5.4, 6.4, 5.2]} />
        <meshStandardMaterial color="#87969a" roughness={0.48} metalness={0.12} />
      </mesh>
      {[[-1.7, 4.3], [0, 4.3], [1.7, 4.3], [-1.7, 1.7], [0, 1.7], [1.7, 1.7]].map(([x, y]) => (
        <mesh key={`${x}-${y}`} position={[x, y, 2.61]}>
          <planeGeometry args={[1.15, 1.35]} />
          <meshStandardMaterial color="#263e48" emissive="#7da5b4" emissiveIntensity={0.12} />
        </mesh>
      ))}
      <mesh
        castShadow
        position={[0, 1.2, 2.62]}
        onClick={(event) => {
          event.stopPropagation();
          interact('building', copy.world.modernCafe, copy.world.modernCafeDescription);
          onEnterBuilding('connected');
        }}
      >
        <boxGeometry args={[1.7, 2.4, 0.16]} />
        <meshStandardMaterial color="#1e2930" roughness={0.35} metalness={0.2} />
      </mesh>
      <Text position={[0, 4.9, 2.68]} fontSize={0.32} color="#dff3ef" anchorX="center">
        CONNECTED
      </Text>
    </group>
  );
}

function DigitalMetropolis({ interact, copy }) {
  return (
    <group position={[0, 0, -34]}>
      <mesh receiveShadow position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 14]} />
        <meshStandardMaterial color="#6d7a7b" roughness={0.72} />
      </mesh>
      {[-4.2, 4.2].map((x, side) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh castShadow receiveShadow position={[0, 5.2, 0]}>
            <boxGeometry args={[3.8, 10.4, 5.6]} />
            <meshStandardMaterial
              color={side === 0 ? '#66808a' : '#80909a'}
              roughness={0.25}
              metalness={0.38}
            />
          </mesh>
          {[-2.8, -0.8, 1.2, 3.2].map((y) => (
            <mesh key={y} position={[0, y + 3.2, 2.84]}>
              <planeGeometry args={[2.8, 0.65]} />
              <meshStandardMaterial
                color="#b5d0d4"
                emissive="#87c5cf"
                emissiveIntensity={0.12}
              />
            </mesh>
          ))}
        </group>
      ))}
      <group
        position={[0, 1.1, 2]}
        onClick={(event) => {
          event.stopPropagation();
          interact('studio', copy.world.digitalStudio, copy.world.digitalStudioDescription);
        }}
      >
        <mesh castShadow>
          <boxGeometry args={[2.8, 2.2, 0.25]} />
          <meshStandardMaterial color="#26383e" roughness={0.32} metalness={0.28} />
        </mesh>
        <Text position={[0, 0, 0.14]} fontSize={0.26} color="#d8eeee" anchorX="center">
          MEDIA LAB
        </Text>
      </group>
      <Text position={[0, 8.4, 3]} fontSize={0.38} color="#eaf1ec" anchorX="center">
        2015 — 2019
      </Text>
    </group>
  );
}

function InterruptedWorld({ interact, copy }) {
  return (
    <group position={[0, 0, -48]}>
      <mesh receiveShadow position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#656962" roughness={0.95} />
      </mesh>
      {[-4.6, 4.6].map((x) => (
        <group key={x}>
          <mesh castShadow receiveShadow position={[x, 2.2, 0]}>
            <boxGeometry args={[3.3, 4.4, 5]} />
            <meshStandardMaterial color="#85867d" roughness={0.82} />
          </mesh>
          <mesh position={[x, 2.2, 2.52]}>
            <planeGeometry args={[1.8, 1.4]} />
            <meshStandardMaterial color="#3d4b4e" roughness={0.7} />
          </mesh>
        </group>
      ))}
      {[-3, 0, 3].map((x) => (
        <mesh
          key={x}
          castShadow
          position={[x, 0.9, 1.7]}
          onClick={(event) => {
            event.stopPropagation();
            interact('home', copy.world.remoteHome, copy.world.remoteHomeDescription);
          }}
        >
          <boxGeometry args={[1.1, 1.8, 0.18]} />
          <meshStandardMaterial color="#4e5c58" roughness={0.86} />
        </mesh>
      ))}
      <mesh position={[0, 1.5, -3]} onClick={(event) => {
        event.stopPropagation();
        interact('research', copy.world.researchCenter, copy.world.researchCenterDescription);
      }}>
        <boxGeometry args={[3.4, 2.8, 1.8]} />
        <meshStandardMaterial color="#c1c3b7" roughness={0.72} />
      </mesh>
      <Text position={[0, 4.1, 3]} fontSize={0.38} color="#f0eee2" anchorX="center">
        2020 — 2022
      </Text>
    </group>
  );
}

function TransitionCity({ interact, copy }) {
  return (
    <group position={[0, 0, -66]}>
      <mesh receiveShadow position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 16]} />
        <meshStandardMaterial color="#718074" roughness={0.76} />
      </mesh>
      {[-4.2, 4.2].map((x, side) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh castShadow receiveShadow position={[0, 3.8, 0]}>
            <boxGeometry args={[3.6, 7.6, 5.4]} />
            <meshStandardMaterial
              color={side === 0 ? '#7f9486' : '#91a397'}
              roughness={0.48}
            />
          </mesh>
          {[[-0.9, 2.8], [0.9, 2.8], [-0.9, 5.1], [0.9, 5.1]].map(([dx, y]) => (
            <mesh key={`${dx}-${y}`} position={[dx, y, 2.72]}>
              <planeGeometry args={[1.1, 1.15]} />
              <meshStandardMaterial color="#c9ded7" emissive="#91cbb3" emissiveIntensity={0.08} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh
        castShadow
        position={[0, 1.4, 2.2]}
        onClick={(event) => {
          event.stopPropagation();
          interact('innovation', copy.world.innovationSpace, copy.world.innovationDescription);
        }}
      >
        <boxGeometry args={[3.8, 2.8, 1.2]} />
        <meshStandardMaterial color="#b8c5b8" roughness={0.55} />
      </mesh>
      {[-4.8, 4.8].map((x) => (
        <mesh key={x} castShadow position={[x, 1.2, -2]}>
          <coneGeometry args={[0.9, 2.4, 8]} />
          <meshStandardMaterial color="#55755a" roughness={0.82} />
        </mesh>
      ))}
      <Text position={[0, 6.2, 3]} fontSize={0.38} color="#edf3e8" anchorX="center">
        2023 — 2026
      </Text>
    </group>
  );
}

function PossibleFuture({ interact, copy }) {
  return (
    <group position={[0, 0, -84]}>
      <mesh receiveShadow position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 18]} />
        <meshStandardMaterial color="#8da79e" roughness={0.58} />
      </mesh>
      {[-4.5, 4.5].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh castShadow position={[0, 4.4, 0]}>
            <cylinderGeometry args={[1.7, 2.3, 8.8, 8]} />
            <meshStandardMaterial color="#9ab2aa" roughness={0.42} metalness={0.12} />
          </mesh>
          {[1.8, 3.8, 5.8, 7.2].map((y) => (
            <mesh key={y} castShadow position={[0, y, 1.55]} rotation={[0.15, 0, 0]}>
              <boxGeometry args={[2.8, 0.18, 1.2]} />
              <meshStandardMaterial color="#557f5f" roughness={0.78} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh
        castShadow
        position={[0, 1.5, 3]}
        onClick={(event) => {
          event.stopPropagation();
          interact('futureSchool', copy.world.futureSchool, copy.world.futureSchoolDescription);
        }}
      >
        <boxGeometry args={[4.2, 3, 2]} />
        <meshStandardMaterial color="#b4cdc3" roughness={0.38} metalness={0.16} />
      </mesh>
      <Text position={[0, 7.8, 3]} fontSize={0.38} color="#f1f5ed" anchorX="center">
        2027 — 2035 · {copy.world.speculativeBadge}
      </Text>
    </group>
  );
}

function UnknownHorizon({ interact, copy }) {
  return (
    <group position={[0, 0, -104]}>
      <mesh receiveShadow position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 22]} />
        <meshStandardMaterial color="#81909d" roughness={0.68} metalness={0.08} />
      </mesh>
      {[-4.6, 0, 4.6].map((x, index) => (
        <mesh key={x} castShadow position={[x, 3.5 + index * 0.5, 0]}>
          <dodecahedronGeometry args={[2.4 + index * 0.25, 0]} />
          <meshStandardMaterial
            color={index === 1 ? '#99aeb5' : '#748795'}
            roughness={0.32}
            metalness={0.28}
          />
        </mesh>
      ))}
      <mesh
        castShadow
        position={[0, 1.4, 4]}
        onClick={(event) => {
          event.stopPropagation();
          interact('habitat', copy.world.habitat, copy.world.habitatDescription);
        }}
      >
        <torusGeometry args={[2.1, 0.28, 12, 32]} />
        <meshStandardMaterial color="#bed3d0" emissive="#90b8c4" emissiveIntensity={0.16} />
      </mesh>
      {[-3.8, 3.8].map((x) => (
        <mesh key={x} castShadow position={[x, 1.4, -3]}>
          <sphereGeometry args={[0.55, 16, 16]} />
          <meshStandardMaterial color="#78ad83" emissive="#6f9c74" emissiveIntensity={0.12} />
        </mesh>
      ))}
      <Text position={[0, 8.2, 4]} fontSize={0.38} color="#edf4f4" anchorX="center">
        2036 — 2046 · {copy.world.speculativeBadge}
      </Text>
      <Text position={[0, 7.65, 4]} fontSize={0.18} color="#cbd8d7" anchorX="center">
        {copy.world.futureDisclaimer}
      </Text>
    </group>
  );
}

function EarlyTechnology({ interact, copy }) {
  return (
    <>
      <group position={[3.8, 0, 3]}>
        <mesh castShadow position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.55, 0.65, 1.6, 16]} />
          <meshStandardMaterial color="#b54c40" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.35, 0.56]} onClick={(event) => {
          event.stopPropagation();
          interact('phone', copy.world.mobilePhone, copy.world.mobilePhoneDescription);
        }}>
          <boxGeometry args={[0.55, 0.9, 0.12]} />
          <meshStandardMaterial color="#1d2528" roughness={0.28} />
        </mesh>
      </group>
      <group position={[-7.2, 0, -8]}>
        {[0, 1, 2].map((x) => (
          <mesh key={x} castShadow position={[x * 0.7, 0.55, 0]} onClick={(event) => {
            event.stopPropagation();
            interact('music', copy.world.musicPlayer, copy.world.musicPlayerDescription);
          }}>
            <boxGeometry args={[0.5, 0.9, 0.16]} />
            <meshStandardMaterial color="#ddd7ca" roughness={0.7} />
          </mesh>
        ))}
      </group>
    </>
  );
}

function TransitionMarkers({ interact, copy }) {
  return (
    <group position={[0, 0, -7]}>
      {[-5, -3, -1, 1, 3, 5].map((x, index) => (
        <mesh
          key={x}
          castShadow
          position={[x, 1.25 + (index % 2) * 0.18, 0]}
          onClick={(event) => {
            event.stopPropagation();
            interact('archive', copy.world.poster, copy.world.posterDescription);
          }}
        >
          <boxGeometry args={[1.1, 1.5, 0.08]} />
          <meshStandardMaterial
            color={index < 3 ? '#c4b596' : '#77b2b4'}
            roughness={0.78}
          />
        </mesh>
      ))}
      <Text position={[0, 2.9, 0]} fontSize={0.28} color="#e7eee7" anchorX="center">
        2009  /  2010
      </Text>
    </group>
  );
}

function MuseumCompanion({ onOpen, copy }) {
  return (
    <group
      position={[2.8, 0.05, 6]}
      onClick={(event) => {
        event.stopPropagation();
        onOpen();
      }}
    >
      <mesh castShadow position={[0, 1.1, 0]}>
        <sphereGeometry args={[0.55, 20, 20]} />
        <meshStandardMaterial color="#d6c38e" emissive="#9c8051" emissiveIntensity={0.12} />
      </mesh>
      <mesh castShadow position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.32, 0.48, 0.9, 12]} />
        <meshStandardMaterial color="#4c6965" roughness={0.62} />
      </mesh>
      <Text position={[0, 2.05, 0]} fontSize={0.24} color="#f4edda" anchorX="center">
        {copy.world.companionName}
      </Text>
    </group>
  );
}

function WorldDestinations({ onSelectSection, copy }) {
  return (
    <>
      {WORLD_DESTINATIONS.map((destination) => (
        <group
          key={destination.id}
          position={destination.position}
          onClick={(event) => {
            event.stopPropagation();
            onSelectSection(getSectionById(destination.sectionId));
          }}
        >
          <mesh castShadow>
            <torusGeometry args={[1.05, 0.12, 12, 32]} />
            <meshStandardMaterial
              color={destination.id === 'archives' ? '#d0c09a' : '#a4d5d2'}
              emissive={destination.id === 'archives' ? '#8a7651' : '#75aaa8'}
              emissiveIntensity={0.16}
            />
          </mesh>
          <Text
            position={[0, 1.55, 0]}
            fontSize={0.24}
            color="#f4edda"
            anchorX="center"
          >
            {destination.id === 'archives'
              ? copy.world.archiveDestination
              : copy.world.finalDestination}
          </Text>
        </group>
      ))}
    </>
  );
}

function FirstPersonController({ interior, selectedYear, onSelectYear, mobileInput }) {
  const keys = useRef({});
  const yaw = useRef(0);
  const pitch = useRef(-0.05);
  const previousPosition = useRef({ x: 0, z: 8 });
  const { camera, gl } = useThree();

  useEffect(() => {
    camera.position.set(0, 2.2, 8);
    function keyDown(event) { keys.current[event.code] = true; }
    function keyUp(event) { keys.current[event.code] = false; }
    function mouseMove(event) {
      if (document.pointerLockElement === gl.domElement) {
        yaw.current -= event.movementX * 0.002;
        pitch.current -= event.movementY * 0.002;
        pitch.current = Math.max(-1.1, Math.min(0.65, pitch.current));
      }
    }
    function lockClick() {
      if (!interior && document.pointerLockElement !== gl.domElement) {
        gl.domElement.requestPointerLock();
      }
    }
    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    window.addEventListener('mousemove', mouseMove);
    gl.domElement.addEventListener('click', lockClick);
    return () => {
      window.removeEventListener('keydown', keyDown);
      window.removeEventListener('keyup', keyUp);
      window.removeEventListener('mousemove', mouseMove);
      gl.domElement.removeEventListener('click', lockClick);
    };
  }, [camera, gl, interior]);

  useEffect(() => {
    if (interior) {
      camera.position.set(0, 2, 3.5);
      yaw.current = Math.PI;
      pitch.current = 0;
    }
  }, [camera, interior]);

  useEffect(() => {
    if (interior) return;
    if (selectedYear <= 2009) camera.position.set(0, 2.2, 8);
    else if (selectedYear <= 2014) camera.position.set(0, 2.2, -12);
    else if (selectedYear <= 2019) camera.position.set(0, 2.2, -34);
    else if (selectedYear <= 2022) camera.position.set(0, 2.2, -48);
    else if (selectedYear <= 2026) camera.position.set(0, 2.2, -66);
    else if (selectedYear <= 2035) camera.position.set(0, 2.2, -84);
    else camera.position.set(0, 2.2, -104);
  }, [camera, interior, selectedYear]);

  useFrame((_, delta) => {
    if (!interior) {
      previousPosition.current = { x: camera.position.x, z: camera.position.z };
      const forward = (keys.current.KeyW || keys.current.ArrowUp ? 1 : 0)
        - (keys.current.KeyS || keys.current.ArrowDown ? 1 : 0)
        + mobileInput.current.forward;
      const sideways = (keys.current.KeyD || keys.current.ArrowRight ? 1 : 0)
        - (keys.current.KeyA || keys.current.ArrowLeft ? 1 : 0)
        + mobileInput.current.sideways;
      const speed = 4.2 * delta;
      camera.position.x += sideways * Math.cos(yaw.current) * speed;
      camera.position.z -= forward * Math.cos(yaw.current) * speed;
      camera.position.x -= forward * Math.sin(yaw.current) * speed;
      camera.position.z -= sideways * Math.sin(yaw.current) * speed;
      yaw.current += mobileInput.current.turn * delta * 1.2;
      camera.position.x = Math.max(-5.5, Math.min(5.5, camera.position.x));
      camera.position.z = Math.max(-114, Math.min(10, camera.position.z));
      const resolvedPosition = resolveWorldCollision(
        camera.position.x,
        camera.position.z
      );
      if (!resolvedPosition) {
        camera.position.x = previousPosition.current.x;
        camera.position.z = previousPosition.current.z;
      }
      onSelectYear(getRepresentativeYear(camera.position.z));
    }
    camera.rotation.set(pitch.current, yaw.current, 0, 'YXZ');
  });

  return null;
}

function Interior({ interiorKind, copy, onExit }) {
  const isConnected = interiorKind === 'connected';
  return (
    <>
      <color attach="background" args={[isConnected ? '#304047' : '#463d31']} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[2, 6, 4]} intensity={1.4} />
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial
          color={isConnected ? '#69777a' : '#6c604c'}
          roughness={0.9}
        />
      </mesh>
      {[-3, -1.2, 0.6, 2.4].map((x, index) => (
        <mesh key={x} castShadow position={[x, 1.15, -2.5]}>
          <boxGeometry args={[1.15, 1.1, 0.8]} />
          <meshStandardMaterial
            color={isConnected ? (index % 2 ? '#86a0a4' : '#52696f') : '#9a8060'}
            roughness={0.72}
          />
        </mesh>
      ))}
      <mesh position={[0, 3.8, -4.8]}>
        <boxGeometry args={[5.2, 1.6, 0.12]} />
        <meshStandardMaterial color="#25383b" emissive="#7b9a93" emissiveIntensity={0.08} />
      </mesh>
      <Text position={[0, 3.8, -4.72]} fontSize={0.32} color="#e8dfc8" anchorX="center">
        {isConnected ? '2012 · CONNECTED CAFÉ' : '2007 · INTERNET CAFÉ'}
      </Text>
      <Text position={[0, 3.25, -4.72]} fontSize={0.18} color="#c9bc9d" anchorX="center">
        {copy.world.interiorTitle}
      </Text>
      <mesh position={[0, 0.8, 4]} onClick={onExit}>
        <boxGeometry args={[1.6, 2.2, 0.14]} />
        <meshStandardMaterial color="#315050" roughness={0.6} />
      </mesh>
      <Text position={[0, 1.8, 3.85]} fontSize={0.22} color="#f2ead6" anchorX="center">
        {copy.world.exitCafe}
      </Text>
    </>
  );
}

export function WorldMuseum({ selectedYear, onSelectYear, onSelectSection, copy }) {
  const [interior, setInterior] = useState(null);
  const [panel, setPanel] = useState(null);
  const [companionOpen, setCompanionOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioContextRef = useRef(null);
  const mobileInput = useRef({ forward: 0, sideways: 0, turn: 0 });

  useEffect(() => () => {
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
  }, []);

  function toggleSound() {
    if (soundEnabled) {
      audioContextRef.current?.close();
      audioContextRef.current = null;
      setSoundEnabled(false);
      return;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.value = 0.025;
    gain.connect(context.destination);

    [110, 164.81, 220].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      oscillator.type = index === 0 ? 'sine' : 'triangle';
      oscillator.frequency.value = frequency;
      voiceGain.gain.value = index === 0 ? 0.55 : 0.18;
      oscillator.connect(voiceGain);
      voiceGain.connect(gain);
      oscillator.start();
    });

    audioContextRef.current = context;
    setSoundEnabled(true);
  }

  function setMobileControl(control, value) {
    mobileInput.current[control] = value;
  }

  function handleSelectYear(nextYear) {
    onSelectYear(nextYear);
    if (nextYear >= 2009) setPanel(copy.world.transitionPanel);
  }

  function handleCanvasPointer() {
    setPanel(null);
  }

  return (
    <div className="world-museum">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.2, 8], fov: 68, near: 0.1, far: 100 }}
        onPointerMissed={handleCanvasPointer}
      >
        {interior ? (
          <Interior
            interiorKind={interior}
            copy={copy}
            onExit={() => setInterior(null)}
          />
        ) : (
          <RoadAndEnvironment
            selectedYear={selectedYear}
            onSelectYear={handleSelectYear}
            onSelectSection={onSelectSection}
            onEnterBuilding={setInterior}
            onOpenCompanion={() => setCompanionOpen(true)}
            copy={copy}
          />
        )}
        <FirstPersonController
          interior={interior}
          selectedYear={selectedYear}
          onSelectYear={onSelectYear}
          mobileInput={mobileInput}
        />
      </Canvas>

      <div className="world-museum__hud" aria-live="polite">
        <span className="world-museum__era">{copy.world.eraLabel}</span>
        <strong>{selectedYear}</strong>
        <span>{copy.world.periodLabel}</span>
        {selectedYear > 2026 && (
          <span className="world-museum__speculative">
            {copy.world.speculativeBadge}
          </span>
        )}
      </div>

      <div className="world-museum__controls">
        <span>{copy.world.controls}</span>
      </div>

      <button
        type="button"
        className={`world-museum__sound ${soundEnabled ? 'is-enabled' : ''}`}
        onClick={toggleSound}
        aria-pressed={soundEnabled}
      >
        {soundEnabled ? copy.world.soundOff : copy.world.soundOn}
      </button>

      {companionOpen && (
        <aside className="world-museum__companion" role="dialog" aria-label={copy.world.companionName}>
          <button type="button" onClick={() => setCompanionOpen(false)} aria-label={copy.world.close}>
            ×
          </button>
          <p>{copy.world.companionTag}</p>
          <h2>{copy.world.companionName}</h2>
          <p>{selectedYear > 2026 ? copy.world.companionFuture : copy.world.companionPast}</p>
        </aside>
      )}

      {!interior && (
        <div className="world-museum__mobile-controls" aria-label={copy.world.mobileControls}>
          <button
            type="button"
            aria-label={copy.world.moveForward}
            onPointerDown={() => setMobileControl('forward', 1)}
            onPointerUp={() => setMobileControl('forward', 0)}
            onPointerLeave={() => setMobileControl('forward', 0)}
          >
            ↑
          </button>
          <button
            type="button"
            aria-label={copy.world.moveLeft}
            onPointerDown={() => setMobileControl('sideways', -1)}
            onPointerUp={() => setMobileControl('sideways', 0)}
            onPointerLeave={() => setMobileControl('sideways', 0)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label={copy.world.moveRight}
            onPointerDown={() => setMobileControl('sideways', 1)}
            onPointerUp={() => setMobileControl('sideways', 0)}
            onPointerLeave={() => setMobileControl('sideways', 0)}
          >
            →
          </button>
          <button
            type="button"
            aria-label={copy.world.moveBackward}
            onPointerDown={() => setMobileControl('forward', -1)}
            onPointerUp={() => setMobileControl('forward', 0)}
            onPointerLeave={() => setMobileControl('forward', 0)}
          >
            ↓
          </button>
          <button
            type="button"
            aria-label={copy.world.turnLeft}
            onPointerDown={() => setMobileControl('turn', -1)}
            onPointerUp={() => setMobileControl('turn', 0)}
            onPointerLeave={() => setMobileControl('turn', 0)}
          >
            ↶
          </button>
          <button
            type="button"
            aria-label={copy.world.turnRight}
            onPointerDown={() => setMobileControl('turn', 1)}
            onPointerUp={() => setMobileControl('turn', 0)}
            onPointerLeave={() => setMobileControl('turn', 0)}
          >
            ↷
          </button>
        </div>
      )}

      {!interior && (
        <button
          type="button"
          className="world-museum__enter"
          onClick={() => setInterior(selectedYear >= 2010 && selectedYear <= 2014 ? 'connected' : 'internet')}
        >
          {copy.world.enterCafe}
        </button>
      )}

      {panel && (
        <aside className="world-museum__panel" role="dialog" aria-label={panel.title}>
          <button type="button" onClick={() => setPanel(null)} aria-label={copy.world.close}>
            ×
          </button>
          <p>{panel.eyebrow}</p>
          <h2>{panel.title}</h2>
          <p>{panel.description}</p>
        </aside>
      )}
    </div>
  );
}
