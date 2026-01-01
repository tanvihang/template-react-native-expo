import { Realm } from '@realm/react';

export class UserSchema extends Realm.Object<UserSchema> {
    static schema = {
        name: "User",
        primaryKey: "id",
        properties: {
            id: "string",
            name: "string",
            email: "string",
            createdAt: "date",
        },
    };
}