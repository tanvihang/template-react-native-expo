import { View, Text } from 'react-native'
import React, { useMemo } from 'react'
import { useLocalSearchParams } from 'expo-router'
import { M43x2RouteParams } from '../../../../navigation/routes';
import { GearCategoryEnum } from '../../../../types/enums';
import { OLYMPUS_CAMERAS } from '../../../../data';
import { OLYMPUS_LENSES } from '../../../../data/gear-wiki';
import CameraDetailCard from '../../../../components/protected-components/gear-components/gear-detail-components/CameraDetailCard';
import LensDetailCard from '../../../../components/protected-components/gear-components/gear-detail-components/LensDetailCard';
import GearDetailCard from '../../../../components/protected-components/gear-components/gear-detail-components/GearDetailCard';
import { CameraType, LensType } from '../../../../types';

const DetailIndexScreen = () => {

  const { id, category } = useLocalSearchParams<M43x2RouteParams['gearDetail']>();

  // Fetch/lookup the item using the id and category
  const item = useMemo(() => {
    if (!id) return null;
    
    switch (category) {
      case GearCategoryEnum.CAMERA:
        return OLYMPUS_CAMERAS.find(camera => camera.Id === id);
      case GearCategoryEnum.LENS:
        return OLYMPUS_LENSES.find(lens => lens.Id === id);
      default:
        return null;
    }
  }, [id, category]);

  const renderItem = () => {
    if (!item) return <GearDetailCard category={category} />;
    
    switch (category) {
      case GearCategoryEnum.CAMERA: 
        return <CameraDetailCard item={item as CameraType} />;
      case GearCategoryEnum.LENS:
        return <LensDetailCard item={item as LensType} />;
      default:
        return <GearDetailCard category={category} />;
    }
  }

  return (
    <View style={{ flex: 1 }}>
      {renderItem()}
    </View>
  )
}

export default DetailIndexScreen