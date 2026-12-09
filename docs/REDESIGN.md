# GatherBH redesign patch

Apply from the root of your existing GatherBH Git repository. Only changed source files are included. No environment variables, Git metadata, dependencies, or build output are included.

    unzip -o "$HOME/Downloads/GatherBH-redesign-patch.zip"
    npx tsc --noEmit && npm run build
    npm run dev

The three updated homepage/category stock photos use Pexels URLs. Their source pages are:
- Dining: https://www.pexels.com/photo/friends-sitting-at-the-table-7444790/
- Cinema: https://www.pexels.com/photo/friends-at-a-movie-theater-8263322/
- Recreation: https://www.pexels.com/photo/friends-playing-bowling-for-recreation-7429513/
Pexels license: https://www.pexels.com/license/
The original offer images from Supabase are unchanged. Fonts are loaded from Google Fonts, with system fallbacks. Image and font downloads were blocked in the editing environment, so actual external rendering should be checked locally.

The existing 4.9 and +2k demo ratings remain, but are marked as illustrative demo figures rather than verified statistics. The 54+ offer count now uses the live offer count. Unimplemented footer support/newsletter controls were replaced by prototype scope information.

TypeScript check passed. Production build could not be run successfully here because the uploaded macOS dependencies lack the Linux Rolldown native binding. Verify the build on the original Mac. No backend SQL, Supabase authentication or RLS settings were modified.
