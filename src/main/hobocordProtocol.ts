/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2025 Vendicated and Vesktop contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { app, protocol } from "electron";

import { handleHobocordAssetsProtocol } from "./userAssets";
import { handleHobocordStaticProtocol } from "./hobocordStatic";

app.whenReady().then(() => {
    protocol.handle("vesktop", async req => {
        const url = new URL(req.url);

        switch (url.hostname) {
            case "assets":
                return handleHobocordAssetsProtocol(url.pathname, req);
            case "static":
                return handleHobocordStaticProtocol(url.pathname, req);
            default:
                return new Response(null, { status: 404 });
        }
    });
});
