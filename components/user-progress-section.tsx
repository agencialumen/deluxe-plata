"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Trophy, Target, Bell } from "lucide-react"
import { UserLevelBadge } from "@/components/user-level-badge"

interface UserProgressSectionProps {
  user: {
    xp: number
    level: string
    username: string
    displayName?: string
  }
  showTips?: boolean
}

export function UserProgressSection({ user, showTips = true }: UserProgressSectionProps) {
  const levelHierarchy = {
    bronze: { min: 0, max: 500, name: "Bronze" },
    prata: { min: 500, max: 1500, name: "Prata" },
    gold: { min: 1500, max: 3000, name: "Gold" },
    platinum: { min: 3000, max: 6000, name: "Platinum" },
    diamante: { min: 6000, max: 10000, name: "Diamante" },
  }

  if (!user.level) {
    return (
      <Card className="bg-gradient-to-br from-yellow-900/20 to-amber-900/20 border-yellow-500/20">
        <CardContent className="p-4">
          <div className="text-center text-muted-foreground">Nível do usuário não definido</div>
        </CardContent>
      </Card>
    )
  }

  const normalizedLevel = user.level.toLowerCase()
  const currentLevelData = levelHierarchy[normalizedLevel as keyof typeof levelHierarchy]

  if (!currentLevelData) {
    return (
      <Card className="bg-gradient-to-br from-yellow-900/20 to-amber-900/20 border-yellow-500/20">
        <CardContent className="p-4">
          <div className="text-center text-muted-foreground">Nível não reconhecido: {user.level}</div>
        </CardContent>
      </Card>
    )
  }

  const nextLevelKey = Object.keys(levelHierarchy)[Object.keys(levelHierarchy).indexOf(normalizedLevel) + 1]
  const nextLevelData = nextLevelKey ? levelHierarchy[nextLevelKey as keyof typeof levelHierarchy] : null

  const progressXP = user.xp - currentLevelData.min
  const requiredXP = currentLevelData.max - currentLevelData.min
  const progressPercentage = Math.min((progressXP / requiredXP) * 100, 100)

  const getProgressTips = () => {
    switch (normalizedLevel) {
      case "bronze":
        return {
          icon: <Target className="h-4 w-4 text-amber-400" />,
          text: "Curta posts para ganhar XP e subir para Prata! (+100 XP por curtida)",
          bgColor: "bg-amber-500/10",
          borderColor: "border-amber-500/20",
          textColor: "text-amber-200",
        }
      case "prata":
        return {
          icon: <Target className="h-4 w-4 text-gray-300" />,
          text: "Agora você pode retuitar! (+150 XP por retweet)",
          bgColor: "bg-gray-400/10",
          borderColor: "border-gray-400/20",
          textColor: "text-gray-200",
        }
      case "gold":
        return {
          icon: <Target className="h-4 w-4 text-yellow-400" />,
          text: "Parabéns! Agora você pode comentar! (+200 XP por comentário)",
          bgColor: "bg-yellow-500/10",
          borderColor: "border-yellow-500/20",
          textColor: "text-yellow-200",
        }
      case "platinum":
      case "diamante":
        return {
          icon: <Target className="h-4 w-4 text-purple-400" />,
          text: "Você tem acesso completo! Use o chat exclusivo e todas as funcionalidades.",
          bgColor: "bg-purple-500/10",
          borderColor: "border-purple-500/20",
          textColor: "text-purple-200",
        }
      default:
        return {
          icon: <Target className="h-4 w-4 text-primary" />,
          text: "Continue interagindo na plataforma para ganhar XP e subir de nível!",
          bgColor: "bg-primary/10",
          borderColor: "border-primary/20",
          textColor: "text-primary",
        }
    }
  }

  const tips = getProgressTips()

  return (
    <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-white">
          <Trophy className="w-5 h-5 text-yellow-400" />
          Progresso XP
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Nível Atual */}
        <div className="flex items-center justify-between">
          <UserLevelBadge level={normalizedLevel as any} size="md" />
          <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">{user.xp.toLocaleString()} XP</Badge>
        </div>

        {/* Barra de Progresso */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{currentLevelData.name}</span>
            {nextLevelData && <span className="text-muted-foreground">{nextLevelData.name}</span>}
          </div>

          <Progress value={progressPercentage} className="h-3" />

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{progressXP.toLocaleString()} XP</span>
            {nextLevelData && <span>{(currentLevelData.max - user.xp).toLocaleString()} XP restantes</span>}
          </div>
        </div>

        {/* Próximo Nível */}
        {nextLevelData && (
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
            <div className="flex items-center gap-2 text-primary">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Próximo: {nextLevelData.name}</span>
            </div>
          </div>
        )}

        {/* Dicas de Progresso */}
        {showTips && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-blue-400" />
              <span className="font-semibold text-sm text-white">Dicas de Progresso</span>
            </div>

            <div className={`flex items-center gap-2 p-3 ${tips.bgColor} rounded-lg border ${tips.borderColor}`}>
              {tips.icon}
              <span className={`text-sm ${tips.textColor}`}>{tips.text}</span>
            </div>

            {/* Informações Adicionais */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-background/20 rounded-lg p-2 text-center">
                <div className="font-semibold text-white">{user.xp.toLocaleString()}</div>
                <div className="text-muted-foreground">XP Total</div>
              </div>
              <div className="bg-background/20 rounded-lg p-2 text-center">
                <div className="font-semibold text-white">{Math.round(progressPercentage)}%</div>
                <div className="text-muted-foreground">Progresso</div>
              </div>
            </div>

            {/* Benefícios do Nível */}
            <div className="text-xs text-muted-foreground/70 bg-background/10 rounded-lg p-2">
              <div className="font-medium text-white mb-1">Benefícios do seu nível:</div>
              {normalizedLevel === "bronze" && "• Curtir posts (+100 XP)"}
              {normalizedLevel === "prata" && "• Curtir posts • Retuitar (+150 XP)"}
              {normalizedLevel === "gold" && "• Curtir • Retuitar • Comentar (+200 XP)"}
              {(normalizedLevel === "platinum" || normalizedLevel === "diamante") &&
                "• Acesso completo • Chat exclusivo • Todas as funcionalidades"}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
