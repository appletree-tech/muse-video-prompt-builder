import type { FormGroupId, Localized } from '../data/types'
import type { WarningCode } from '../engine/warnings'

const L = (ko: string, en: string): Localized => ({ ko, en })

export interface Step {
  id: string
  label: Localized
  description: Localized
  groups: FormGroupId[]
  /** Warnings that point the user at this step. */
  warnings: WarningCode[]
}

export const STEPS: Step[] = [
  {
    id: 'basics',
    label: L('기본', 'Basics'),
    description: L('길이, 비율, 그리고 이 장면이 어떤 순간인지', 'Length, ratio and what moment this is'),
    groups: ['format', 'situation'],
    warnings: ['promptTooLong', 'longClip', 'talkingHeadLength', 'nearlyEmpty', 'productionNote'],
  },
  {
    id: 'elements',
    label: L('등장 요소', 'Elements'),
    description: L('참조 이미지·영상·오디오와 화면에 나올 글자', 'Image, video and audio references and on-screen text'),
    groups: ['references', 'onScreenText'],
    warnings: ['tooManyReferences', 'ostNoSurface', 'ostTimeOutOfRange', 'manyReferences', 'groupPositions', 'layoutWords',
      'tooManyVideos', 'videoInputRules', 'castFromVideo', 'motionPromptLong', 'tooManyAudios', 'voiceClipTip',
      'voiceAdjectives', 'duplicateVoice', 'voiceUnbound', 'soundtrackVsMusic', 'soundtrackDropsSfx', 'soundtrackVsSilent', 'oneSoundtrack',
      'voiceVsSilent', 'voiceVsSoundtrack', 'missingReference', 'soundtrackVoice'],
  },
  {
    id: 'scene',
    label: L('장면과 촬영', 'Scene & camera'),
    description: L('어디서, 누가, 어떻게 찍는지', 'Where, who films it and how'),
    groups: ['scene', 'pov', 'camera', 'style'],
    warnings: ['povMismatch'],
  },
  {
    id: 'timeline',
    label: L('타임라인', 'Timeline'),
    description: L('구간마다 동작, 표정, 대사', 'Action, expression and lines per beat'),
    groups: ['timeline'],
    warnings: ['beatOutOfRange', 'beatInvalid', 'beatOverlap', 'timelineShort', 'dialogueTooLong',
      'languageMismatch', 'lineTooLongForBeat', 'timelineGap', 'timelineLateStart', 'beatOrder'],
  },
  {
    id: 'sound',
    label: L('연기와 소리', 'Performance & sound'),
    description: L('연기, 목소리, 소리, 엔딩, 제외 항목', 'Acting, voice, sound, ending and exclusions'),
    groups: ['performance', 'voice', 'realism', 'audio', 'ending', 'exclusions'],
    warnings: ['voiceVsSilent', 'soundtrackVsSilent', 'silentWithDialogue', 'silentWithSfx', 'cutsConflict', 'customExclusionTip',
      'voiceWithoutDialogue', 'realismWithStylized', 'endingNeedsDialogue', 'endingVsLastFrame'],
  },
]
