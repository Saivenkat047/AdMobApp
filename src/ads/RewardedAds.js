import React, { useEffect, useState } from 'react';
import { View, Button } from 'react-native';
import { RewardedAd, TestIds, AdEventType, RewardedAdEventType } from 'react-native-google-mobile-ads';

const RewardedAds = () => {
  const [rewardedAd, setRewardedAd] = useState(null);

  useEffect(() => {
    const ad = RewardedAd.createForAdRequest(TestIds.REWARDED);

    // Set up event listeners for different ad events
    ad.addAdEventListener(RewardedAdEventType.LOADED, () => {
      console.log('Ad has loaded');
    });

    ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD, (reward) => {
      console.log('User earned reward of ', reward);
    });

    ad.addAdEventListener(AdEventType.ERROR, (error) => {
      console.log('Ad failed to load with error: ', error);
    });

    // Load the ad
    ad.load();
    setRewardedAd(ad);

    // Cleanup on unmount
    return () => {
      ad.removeAllListeners();
    };
  }, []);

  const showRewardedAd = () => {
    if (rewardedAd) {
      rewardedAd.show().catch((error) => {
        console.error('Failed to show Rewarded Ad:', error);
      });
    }
  };

  return (
    <View>
      <Button title="Show Rewarded Ad" onPress={showRewardedAd} />
    </View>
  );
};

export default RewardedAds;
