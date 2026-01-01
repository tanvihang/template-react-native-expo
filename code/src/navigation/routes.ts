import type { Href } from "expo-router";
import { GearCategoryEnum } from "../types/enums";

export const Routes = {
    //* Auth
    //* Sign Up
    signUp: '/(auth)/signUp',

    //* Sign In
    signIn: '/(auth)/signIn',

    //* Others
    forgotPassword: '/(auth)/forgotPassword',
    onboarding: '/(auth)/onBoarding',

    //* Protected
    home: '/(protected)/(tabs)/home',
    frame: '/(protected)/(tabs)/frame',
    gear: '/(protected)/(tabs)/gear',
    recipe: '/(protected)/(tabs)/recipe',
    compute: '/(protected)/(tabs)/compute',

    setting: '/(protected)/settings',
    developerPlayground: '/(protected)/settings/developer-playground',
    errorPlayground: '/(protected)/settings/developer-playground/errorPlayground',


    //* Common
    language: '/language',
    fontSize: '/fontSize',

} satisfies Record<string, Href>;

export type M43x2RouteParams = {
    gearDetail: {
        id: string;
        category: GearCategoryEnum;
    },
    gearItemWiki: {
        itemWiki: GearCategoryEnum;
    }
}
