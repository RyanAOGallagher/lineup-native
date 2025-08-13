import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Polygon, Text } from 'react-native-svg';

// Combined provinces data with shape points
const provinces = [
  {
    id: 'gyeonggi',
    name: 'Gyeonggi',
    koreanName: '',
    points:
      '376.76 293.46 555.14 473.55 476.24 677.66 364.75 657.08 284.14 413.52 376.76 293.46',
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    id: 'gangwon',
    name: 'Gangwon',
    koreanName: '강원',
    points:
      '712.93 169.96 877.59 454.69 985.25 725.48 553.89 597.69 586.01 471.84 402.49 284.88 712.93 169.96',
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    id: 'chungbuk',
    name: 'N. Chungcheong',
    koreanName: '충북',
    points:
      '524.93 640.1 751.38 677.66 582.36 812.71 619.6 946.35 515.65 970.48 472.96 721.76 524.93 640.1',
    labelOffsetX: 0,
    labelOffsetY: -30,
  },
  {
    id: 'chungnam',
    name: 'S. Chungcheong',
    koreanName: '충남',
    points:
      '157.43 750.53 259.56 806.22 288.65 936.88 498.95 959.15 478.53 837.57 451.98 703.01 377.74 693.95 344.33 717.86 229.25 670.04 157.43 750.53',
    labelOffsetX: 40,
    labelOffsetY: 30,
  },
  {
    id: 'gyeongbuk',
    name: 'N. Gyeongsang',
    koreanName: '경북',
    points:
      '774.12 683.87 978.29 786.88 990.35 1095.92 798.24 1125.62 646.04 1004.97 598.71 824 774.12 683.87',
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    id: 'jeonbuk',
    name: 'N. Jeolla',
    koreanName: '전북',
    points:
      '273.9 987.9 462.29 970.48 564.42 987.9 569.94 1034.67 528.18 1198.01 383.41 1188.73 328.19 1145.11 227.5 1166.45 273.9 987.9',
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    id: 'gyeongnam',
    name: 'S. Gyeongsang',
    koreanName: '경남',
    points:
      '598.71 1024.15 541.48 1213.47 582.36 1302.57 658.42 1263.59 911.78 1247.81 931.26 1190.27 877.44 1138.3 788.35 1146.66 598.71 1024.15',
    labelOffsetX: -10,
    labelOffsetY: 20,
  },
  {
    id: 'daejeon',
    name: 'Daejeon',
    koreanName: '',
    points: '896 1125.62 994.37 1110.46 963.75 1190.27 896 1125.62',
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    id: 'jeonnam',
    name: 'S. Jeolla',
    koreanName: '전남',
    points:
      '222.24 1183.78 315.97 1163.36 390.21 1218.11 514.57 1224.61 560.05 1309.06 324.32 1461.26 243.58 1494.67 222.24 1183.78',
    labelOffsetX: 0,
    labelOffsetY: 50,
  },
  {
    id: 'jeju',
    name: 'Jeju',
    koreanName: '제주',
    points:
      '314.7 1598.14 333.26 1627.84 463.19 1612.99 500.31 1559.79 466.9 1517.71 346.87 1557.31 314.7 1598.14',
    labelOffsetX: 20,
    labelOffsetY: 0,
  },
  {
    id: 'seoul',
    name: 'Seoul',
    koreanName: '',
    points:
      '342.57 468.1 364.38 472.27 384.34 453.71 407.54 437.47 437.7 485.56 405.68 520.07 352.78 506.15 342.57 468.1',
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
];

// Calculate center points for each province
const provincesWithCenters = provinces.map((province) => {
  const points = province.points.split(/\s+/).map(Number);
  let sumX = 0,
    sumY = 0;

  for (let i = 0; i < points.length; i += 2) {
    sumX += points[i];
    sumY += points[i + 1];
  }

  return {
    ...province,
    centerX: sumX / (points.length / 2),
    centerY: sumY / (points.length / 2),
  };
});

// Find the bounding box of the map data to set optimal viewBox
const boundingBox = (() => {
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;

  provinces.forEach((province) => {
    const coords = province.points.split(/\s+/).map(Number);
    for (let i = 0; i < coords.length; i += 2) {
      const x = coords[i];
      const y = coords[i + 1];

      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  });

  // Add some padding
  const padding = 50;
  return {
    minX: minX - padding,
    minY: minY - padding,
    width: maxX - minX + padding * 2,
    height: maxY - minY + padding * 2,
  };
})();

// Calculate the aspect ratio based on the map's actual dimensions
const mapAspectRatio = boundingBox.width / boundingBox.height;

const viewBox = `${boundingBox.minX} ${boundingBox.minY} ${boundingBox.width} ${boundingBox.height}`;

interface KoreaMapProps {
  onProvinceSelect?: (provinceId: string | null) => void;
}

export const KoreaMap: React.FC<KoreaMapProps> = ({ onProvinceSelect }) => {
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  const handleProvincePress = (provinceId: string) => {
    if (selectedProvince === provinceId) {
      setSelectedProvince(null);
      onProvinceSelect?.(null);
    } else {
      setSelectedProvince(provinceId);
      onProvinceSelect?.(provinceId);
    }
  };

  return (
    <View style={[styles.container, { aspectRatio: mapAspectRatio }]}>
      <Svg
        width="100%"
        height="100%"
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
      >
        {provincesWithCenters.map((province) => (
          <React.Fragment key={province.id}>
            <Polygon
              points={province.points}
              fill={selectedProvince === province.id ? '#00ff9D' : '#121212'}
              stroke="white"
              strokeWidth="8"
              strokeMiterlimit="10"
              onPress={() => handleProvincePress(province.id)}
            />
            <Text
              x={province.centerX + province.labelOffsetX}
              y={province.centerY + province.labelOffsetY}
              fill="white"
              fontSize="45"
              fontWeight="bold"
              textAnchor="middle"
              alignmentBaseline="middle"
              onPress={() => handleProvincePress(province.id)}
            >
              {province.koreanName}
            </Text>
          </React.Fragment>
        ))}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 400,
  },
});
