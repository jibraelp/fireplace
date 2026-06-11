import { UserProfile } from '../types';
import { OnboardingStackParamList } from '../navigation/types';
import { isUsingEmulator } from '../config/firebase';

export function isEmailVerifiedForOnboarding(emailVerified: boolean): boolean {
  return emailVerified || isUsingEmulator();
}

export function resolveInitialOnboardingRoute(
  emailVerified: boolean,
  profile: UserProfile
): keyof OnboardingStackParamList {
  if (!isEmailVerifiedForOnboarding(emailVerified)) return 'EmailVerification';
  if (!profile.onboardingLocationDone) return 'LocationPermission';
  if (!profile.onboardingProfileDone) return 'OnboardingProfile';
  if (!profile.onboardingRadiusDone) return 'OnboardingRadius';
  return 'OnboardingNotifications';
}
