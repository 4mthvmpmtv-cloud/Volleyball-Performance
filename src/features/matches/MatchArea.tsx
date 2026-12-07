import { lazy } from 'react'
import { Card } from '../../design/components'
import { DeviceForm } from '../teams/TeamManagement'
import { Dashboard } from './Dashboard'
import { Archive, Hub, Tournament } from './Hub'
import { Setup } from './Setup'
import { useRecords } from './store'
import { useClub } from './useClub'
import { SyncBadge } from './ui'
import './matches.css'

const Live = lazy(() => import('./Live'))
const Analysis = lazy(() => import('./Analysis'))

export default function MatchArea({ area, page, param }: { area: 'dashboard' | 'matches' | 'analysis'; page?: string; param?: string }) {
  const club = useClub()
  const { tournaments, loaded } = useRecords()
  if (club.kind !== 'ready') {
    if (club.kind === 'checking') return <p role="status">Vereinsfreigabe wird geprüft …</p>
    if (area === 'dashboard') return null
    return <Card title="Gerät freigeben" className="vp-wide">
      <p>{club.kind === 'unauthorized' ? 'Mit Vereins-ID und Verwaltungsschlüssel einmalig freigeben.' : club.message}</p>
      <DeviceForm />
    </Card>
  }
  if (area === 'dashboard') return <Dashboard />
  const live = area === 'matches' && page === 'live' && param
  let content
  if (area === 'analysis') content = <Analysis key={page + '/' + param} kind={page} id={param} />
  else if (live) content = <Live id={param} />
  else if (page === 'setup' || page === 'quick') {
    const tournament = tournaments.find(row => row.id === param)
    // Erst nach dem Laden einrichten, damit Vorbelegungen vorhanden sind.
    content = !loaded ? <p role="status">Lädt …</p> : <Setup key={page + param} club={club.value} tournament={tournament} quick={page === 'quick'} />
  } else if (page === 'archive') content = <Archive />
  else if (page === 'tournament' && param) content = <Tournament id={param} />
  else content = <Hub club={club.value} />
  return <>{!live && <div className="vp-sync-line"><SyncBadge /></div>}{content}</>
}
