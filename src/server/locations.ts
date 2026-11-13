import { GlideRecord } from '@servicenow/glide'

// Your Turn (9-43): cmn_location is typed by now-sdk dependencies, so a misspelled column fails the build.
export function locationNames(): string[] {
    const location: GlideRecord<'cmn_location'> = new GlideRecord('cmn_location')
    location.query()
    const names: string[] = []
    while (location.next()) {
        names.push(location.name.toString())
    }
    return names
}
