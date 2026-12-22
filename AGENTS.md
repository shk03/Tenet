# Updating Tenet

Edit `work/Tenet` and increment the release and build numbers in `Info.plist` for each release. Run `work/Tenet/build.sh` without arguments to update the existing `outputs/Tenet.app` and its source ZIP. This workflow verifies and archives the previous version under `work/.archives.noindex` before replacing it.

Keep test builds in a private `.noindex` directory. Leave only the current Tenet app visible in Mac search. Verify the archive, the installed app signature, Spotlight and Launch Services after each update.
