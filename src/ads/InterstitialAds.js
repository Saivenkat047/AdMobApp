import React, { useEffect, useState } from 'react';
import { View, Button } from 'react-native';
import { InterstitialAd, TestIds, AdEventType } from 'react-native-google-mobile-ads';

const InterstitialAds = () => {
  const [interstitialAd, setInterstitialAd] = useState(null);

  useEffect(() => {
    // Create and load the Interstitial Ad
    const ad = InterstitialAd.createForAdRequest(TestIds.INTERSTITIAL);

    ad.addAdEventListener(AdEventType.LOADED, () => {
      console.log('Interstitial Ad Loaded');
    });

    ad.addAdEventListener(AdEventType.CLOSED, () => {
      console.log('Interstitial Ad Closed');
    });

    ad.addAdEventListener(AdEventType.ERROR, (error) => {
      console.error('Interstitial Ad failed to load', error);
    });

    ad.load();
    setInterstitialAd(ad);

    return () => {
      ad.removeAllListeners();
    };
  }, []);

  const showInterstitialAd = () => {
    if (interstitialAd) {
      interstitialAd.show().catch((error) => {
        console.error('Failed to show Interstitial Ad:', error);
      });
    }
  };

  return (
    <View>
      <Button title="Show Interstitial Ad" onPress={showInterstitialAd} />
    </View>
  );
};

export default InterstitialAds;
