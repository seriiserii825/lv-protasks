<?php

namespace App;

use App\Models\Setting;

class ProTask{
    /**
     * The ProTask version.
     *
     * @var string
     */
    const VERSION = '1';

    /**
     * The envato item ID.
     *
     * @var string
     */
    const ITEM_ID = '';

    public function getSettingsEmailNotifications(): array
    {
        $settingQuery = Setting::where('slug','email_notifications')->first();
        $settings = is_string($settingQuery->value) ? json_decode($settingQuery->value, true) : $settingQuery->value;
        $notifications = [];
        foreach ($settings as $setting){
            $notifications[$setting['slug']] = $setting['value'];
        }
        return $notifications;
    }

    public function getSettingsSlackNotifications(): array
    {
        $settingQuery = Setting::where('slug','slack_notifications')->first();
        $settings = is_string($settingQuery->value) ? json_decode($settingQuery->value, true) : $settingQuery->value;
        $notifications = [];
        foreach ($settings as $setting){
            $notifications[$setting['slug']] = $setting['value'];
        }
        return $notifications;
    }
}
