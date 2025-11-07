import React, { useEffect, useState } from 'react';
import { View, Button } from 'react-native';
import { AppOpenAd, InterstitialAd, RewardedAd, BannerAd, TestIds, AdEventType } from 'react-native-google-mobile-ads';

const AppOpenAds = () => {
  const [appOpenAd, setAppOpenAd] = useState(null);

  useEffect(() => {
    // Create and load the App Open Ad
    const ad = AppOpenAd.createForAdRequest(TestIds.APP_OPEN);

    ad.addAdEventListener(AdEventType.LOADED, () => {
      console.log('App Open Ad Loaded');
    });
    
    ad.addAdEventListener(AdEventType.CLOSED, () => {
      console.log('App Open Ad Closed');
    });

    ad.addAdEventListener(AdEventType.ERROR, (error) => {
      console.error('App Open Ad failed to load', error);
    });

    ad.load();
    setAppOpenAd(ad);

    return () => {
      ad.removeAllListeners();
    };
  }, []);

  const showAppOpenAd = () => {
    if (appOpenAd) {
      appOpenAd.show().catch((error) => {
        console.error('Failed to show App Open Ad:', error);
      });
    }
  };

  return (
    <View>
      <Button title="Show App Open Ad" onPress={showAppOpenAd} />
    </View>
  );
};

export default AppOpenAds;
