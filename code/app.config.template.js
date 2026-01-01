

const IS_DEV = process.env.APP_VARIANT === 'development';
const IS_STAGING = process.env.APP_VARIANT === 'staging';

// Define all your API endpoints here
const getApiConfig = () => {
  if (IS_DEV) {
    return {
      sentrySdn: 'PLACE_HOLDER_SENTRY_DSN',
      openWeatherMapApi: 'PLACE_HOLDER_API_URL',
      openWeatherMapApiKey: 'PLACE_HOLDER_API_KEY'
    };
  }
  
  if (IS_STAGING) {
    return {
      sentrySdn: 'PLACE_HOLDER_SENTRY_DSN',
      openWeatherMapApi: 'PLACE_HOLDER_API_URL',
      openWeatherMapApiKey: 'PLACE_HOLDER_API_KEY'
    };
  }
  
  // Production
  return {
      sentrySdn: 'PLACE_HOLDER_SENTRY_DSN',
      openWeatherMapApi: 'PLACE_HOLDER_API_URL',
      openWeatherMapApiKey: 'PLACE_HOLDER_API_KEY'
  };
};

export default {
  expo: {
    name: IS_DEV ? ' TRNE (DEV)' : IS_STAGING ? ' TRNE (STG)' : ' TRNE',
    slug: 'template_react_native_expo',
    version: '1.0.0',
    plugins: [
      'expo-router',
    ],
    experiments: {
      typedRoutes: true
    },
    scheme: 'templatereactnativeexpo',
    ios: {
      "bundleIdentifier": "com.atpical.templatereactnativeexpo",
      "icon": "./assets/images/icon.png"
    },
    android: {
      "package": "com.atpical.templatereactnativeexpo",
      "icon": "./assets/images/icon.png"
    },
    extra: {
      ...getApiConfig(),
      environment: IS_DEV ? 'development' : IS_STAGING ? 'staging' : 'production',
    },
  },
};
